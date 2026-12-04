<script setup lang="ts">
import { onBeforeRouteLeave } from "vue-router";
import type { Data } from "~/utils/api";
import HomeBag from "~/components/home/HomeBag.vue";
import HomePurchaseDialog from "~/components/home/HomePurchaseDialog.vue";
import HomeStage from "~/components/home/HomeStage.vue";

definePageMeta({ layout: "default" });

const { t, locale } = useLocale();

const { api, safeUrl } = useApi();

const { session, refreshUser, avatar } = useSession();

const { hotel } = useOfficialBrand();

const route = useRoute();

const username = encodeURIComponent(String(route.params.username));

const { busy, error, fields, success, run } = usePage();

const {
  home,
  items,
  inventory,
  editing,
  dirty,
  backgroundId,
  owner,
  previewItems,
  previewBackground,
  visibleItems,
  background,
  selectedItem,
  load,
  place,
  remove,
  drag,
  preview,
  endPreview,
  updateSelected,
} = await useHomeLayout(username);

const { purchaseAndPlace, purchaseBatch } = useHomePurchases(username, {
  inventory,
  items,
  previewItems,
  previewBackground,
  place,
});

const shop = ref<Data<"HomeShop">>({ categories: [], items: [] });

const bag = ref<InstanceType<typeof HomeBag>>();

const purchaseDialog = ref<InstanceType<typeof HomePurchaseDialog>>();

useSeoMeta({
  title: () =>
    t("Home of :u", {
      u: home.value?.user.username || String(route.params.username),
    }),
});

onBeforeRouteLeave(
  () =>
    !dirty.value || window.confirm(t("Leave without saving your home layout?")),
);

async function edit() {
  await run(async () => {
    shop.value = (await api<Data<"HomeShop">>("/home-shop")).data;

    editing.value = true;
  });
}

async function save() {
  await run(async () => {
    await api(`/homes/${username}`, "PUT", {
      items: items.value.map((item) => ({
        id: item.id,
        x: item.x,
        y: item.y,
        z: item.z,
        placed: item.placed,
        is_reversed: item.is_reversed,
        theme: item.theme,
        extra_data: item.extra_data,
      })),
      backgroundId: backgroundId.value,
    });

    endPreview();

    dirty.value = false;

    editing.value = false;

    selectedItem.value = null;

    await load();
  }, "Your home has been saved.");
}

async function cancel() {
  await run(async () => {
    await load();

    endPreview();

    dirty.value = false;

    editing.value = false;

    selectedItem.value = null;
  });
}

function placeItems(selected: Data<"HomeItem">[]) {
  selected.forEach(place);

  bag.value?.close();
}

function previewItemsFromShop(selected: Data<"HomeDefinition">[]) {
  selected.forEach(preview);

  bag.value?.close();
}

async function buy(
  item: Data<"HomeDefinition">,
  quantity: number,
  placeAfterPurchase = true,
) {
  if (busy.value) {
    return;
  }

  await run(
    async () => {
      await purchaseAndPlace(item, quantity, undefined, placeAfterPurchase);

      if (placeAfterPurchase) {
        bag.value?.close();
      }
    },
    placeAfterPurchase
      ? "Items purchased and placed. Save your home to keep this layout."
      : "Items purchased and added to your inventory.",
  );
}

async function buySelected(
  targets: Data<"HomeDefinition">[],
  placeAfterPurchase = true,
) {
  if (busy.value || !targets.length) {
    return;
  }

  let failures: string[] = [];

  await run(
    async () => {
      const result = await purchaseBatch(
        targets.map((definition) => ({ definition })),
        placeAfterPurchase,
      );

      failures = result.failures;

      if (placeAfterPurchase) {
        bag.value?.close();
      }
    },
    placeAfterPurchase
      ? "Items purchased and placed. Save your home to keep this layout."
      : "Items purchased and added to your inventory.",
  );

  if (failures.length) {
    success.value = "";

    error.value = failures.join(" ");
  }
}

async function confirmPreview() {
  await run(async () => {
    await refreshUser();

    purchaseDialog.value?.open([
      ...previewItems.value.flatMap((item) =>
        item.definition ? [item.definition] : [],
      ),
      ...(previewBackground.value ? [previewBackground.value] : []),
    ]);
  });
}

function removePreview(item: Data<"HomeDefinition">) {
  previewItems.value = previewItems.value.filter(
    (entry) => entry.definition?.id !== item.id,
  );

  if (previewBackground.value?.id === item.id) {
    previewBackground.value = null;
  }
}

async function buyPreview(selected: Data<"HomeDefinition">[]) {
  const targets = [
    ...previewItems.value.map((entry) => ({
      definition: entry.definition!,
      position: entry,
    })),
    ...(previewBackground.value
      ? [{ definition: previewBackground.value, position: undefined }]
      : []),
  ];

  const selectedTargets = targets.filter((entry) =>
    selected.some((item) => item.id === entry.definition.id),
  );

  if (busy.value || !selectedTargets.length) {
    return;
  }

  let failures: string[] = [];

  let purchased = 0;

  await run(async () => {
    const result = await purchaseBatch(selectedTargets);

    failures = result.failures;

    purchased = result.purchased;
  });

  if (purchased) {
    await save();
  }

  if (failures.length) {
    error.value = failures.join(" ");
  }
}

const headerBackground = computed(() => {
  const image = safeUrl(background.value);

  return image ? `url('${image}')` : undefined;
});

const joined = computed(() =>
  home.value?.member_since
    ? new Date(home.value.member_since).toLocaleDateString(
        locale.value.replace("_", "-"),
        { month: "long", day: "numeric", year: "numeric" },
      )
    : "",
);
</script>

<template>
  <AppNotice :error="error" :fields="fields" :success="success" />

  <template v-if="home">
    <section
      class="relative left-1/2 -mt-6 w-screen -translate-x-1/2 bg-[#069] bg-[url(/official/art/hotel.png)] bg-cover bg-[position:50%_60%] [image-rendering:pixelated] after:absolute after:-bottom-0.5 after:left-0 after:block after:h-0.5 after:w-full after:bg-[linear-gradient(rgba(0,0,0,0.3),transparent)] after:content-['']"
      :style="
        headerBackground ? { backgroundImage: headerBackground } : undefined
      "
    >
      <div
        class="mx-auto flex h-[142px] max-w-[1200px] items-center px-3 min-[767px]:pl-[102px] min-[959px]:pl-[142px]"
      >
        <span
          class="relative z-10 block size-[92px] shrink-0 overflow-hidden rounded-full border-2 border-solid border-[#267b91] bg-[#02353c] shadow-[0_1px_0_2px_rgba(0,0,0,0.3)]"
        >
          <img
            class="absolute top-0 left-1/2 max-w-none -translate-x-1/2"
            :src="avatar(home.user, { direction: 4, head_direction: 3 })"
            :alt="home.user.username"
          />
        </span>

        <div
          class="relative -ml-6 min-w-0 flex-1 rounded-[3px] bg-black/50 py-1.5 pr-6 pl-9 min-[767px]:max-w-[500px]"
        >
          <h1
            class="font-ubuntu-condensed m-0 truncate pr-24 text-4xl leading-[1.2] font-normal text-white normal-case [text-shadow:0_1px_rgba(0,0,0,0.3)]"
          >
            {{ home.user.username }}
          </h1>

          <p
            v-if="home.user.motto"
            class="m-0 truncate text-sm leading-[1.4] [text-shadow:0_1px_rgba(0,0,0,0.3)]"
          >
            {{ home.user.motto }}
          </p>

          <p
            v-if="joined"
            class="m-0 truncate text-sm leading-[1.4] text-white [text-shadow:0_1px_rgba(0,0,0,0.3)]"
          >
            {{ t("Joined :date", { date: joined }) }}
          </p>

          <p
            class="absolute top-2 right-3 m-0 flex items-center gap-1.5 text-sm leading-[1.4] text-white [text-shadow:0_1px_rgba(0,0,0,0.3)]"
          >
            <span
              class="block size-2.5 shrink-0 rounded-full shadow-[0_0_0_2px_rgba(0,0,0,0.3)]"
              :class="home.user.online ? 'bg-[#8eda55]' : 'bg-[#c0174e]'"
              aria-hidden="true"
            ></span>
            {{ t(home.user.online ? "Online now" : "Offline") }}
          </p>
        </div>
      </div>
    </section>

    <div
      class="mx-auto mt-6 flex max-w-[928px] flex-col items-center gap-3 [&_*:not(section>button)]:rounded-none! [&_section>button]:-top-2.5! [&_section>button]:-right-2.5! [&_section>button]:size-6! [&_section>button]:rounded-full! [&_section>button]:border-2! [&_section>button]:border-solid! [&_section>button]:border-white! [&_section>button]:bg-[#c0174e]! [&_section>button]:text-sm! [&_section>button]:leading-none! [&_section>button]:shadow-[0_2px_0_rgba(0,0,0,0.35)]! [&_section>button:hover]:bg-[#e2407e]! [--border:#2685bc] [--empty-bg:#103960] [--empty-text:#7ecaee] [--header:#0e3955] [--muted:#7ecaee] [--panel:#0b6395] [--surface-inset:#0e3955] [--surface-muted:#103960] [--text-dim:#7ecaee] [--text-secondary:#cfe8f5] [--text-subtle:#9fc6dc] [--text:#ffffff] [&_.text-blue-500]:text-white"
    >
      <div
        v-if="owner"
        class="flex w-full flex-wrap items-center justify-end gap-3"
      >
        <button
          v-if="!editing"
          :class="officialCommunityButton('blue')"
          :disabled="busy"
          @click="edit"
        >
          {{ t("Edit my home") }}
        </button>

        <template v-else>
          <button
            :class="officialCommunityButton('blue')"
            :disabled="busy"
            @click="bag?.open('inventory')"
          >
            {{ t("Inventory") }}
          </button>

          <button
            :class="officialCommunityButton('yellow')"
            :disabled="busy"
            @click="bag?.open('shop')"
          >
            {{ t("Shop") }}
          </button>

          <span class="hidden grow min-[532px]:block" aria-hidden="true"></span>

          <button
            :class="officialCommunityButton('red')"
            :disabled="busy"
            @click="cancel"
          >
            {{ t("Cancel") }}
          </button>

          <button
            :class="officialCommunityButton('green')"
            :disabled="busy"
            @click="save"
          >
            {{ t(busy ? "Saving..." : "Save") }}
          </button>
        </template>
      </div>

      <div
        v-if="previewItems.length || previewBackground"
        class="flex w-full flex-col gap-3 rounded-[3px] border-2 border-solid border-[#ffb900] bg-[#103960] p-3 leading-[1.4] text-white min-[532px]:flex-row min-[532px]:items-center min-[532px]:justify-between"
      >
        <span>
          {{ t("Preview mode - drag items to arrange, then purchase") }}
        </span>

        <div class="flex shrink-0 items-center gap-3">
          <button
            :class="officialCommunityButton('red')"
            :disabled="busy"
            @click="endPreview"
          >
            {{ t("Cancel") }}
          </button>

          <button
            :class="officialCommunityButton('green')"
            :disabled="busy"
            @click="confirmPreview"
          >
            {{ t("Buy & Save") }}
          </button>
        </div>
      </div>

      <OfficialCommunityItemEditor
        v-if="editing && selectedItem"
        :item="selectedItem"
        @update="updateSelected"
        @remove="remove(selectedItem!)"
      />

      <div
        class="w-full overflow-x-auto rounded-[3px] shadow-[0_1px_2px_rgba(0,0,0,0.3)]"
      >
        <div
          class="w-[928px] [&>div]:rounded-[3px] [&>div]:border-2 [&>div]:bg-[#0e3955]"
        >
          <HomeStage
            :items="visibleItems"
            :background="background"
            :username="username"
            :member-since="home.member_since"
            :visitor="!!session.user && !owner"
            :owner="owner"
            :editing="editing"
            :selected-id="selectedItem?.id"
            @remove="remove"
            @drag="drag"
            @select="selectedItem = $event"
          />
        </div>
      </div>

      <HomePurchaseDialog
        ref="purchaseDialog"
        :busy="busy"
        @confirm="buyPreview"
        @remove="removePreview"
      />

      <HomeBag
        ref="bag"
        :inventory="inventory"
        :shop="shop"
        :busy="busy"
        :error="error"
        :fields="fields"
        :success="success"
        @place="placeItems"
        @preview="previewItemsFromShop"
        @buy="buy"
        @buy-selected="buySelected"
      />
    </div>
  </template>
</template>
