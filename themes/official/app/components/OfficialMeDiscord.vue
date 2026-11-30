<script setup lang="ts">
interface DiscordMember {
  id: string;
  username: string;
  avatar_url: string;
  status: string;
}

interface DiscordGuild {
  name: string;
  instant_invite: string | null;
  presence_count?: number;
  members: DiscordMember[];
}

const { t } = useLocale();

const { session } = useSession();

const { safeUrl } = useApi();

const guild = ref<DiscordGuild | null>(null);

const invite = computed(() =>
  safeUrl(guild.value?.instant_invite || session.bootstrap.discord_url || ""),
);

const visible = computed(
  () => !!invite.value || !!session.bootstrap.discord_widget_id,
);

const statusColors: Record<string, string> = {
  online: "bg-[#8eda55]",
  idle: "bg-[#ffb900]",
  dnd: "bg-[#c0174e]",
};

const controller = new AbortController();

onBeforeUnmount(() => controller.abort());

onMounted(async () => {
  const id = session.bootstrap.discord_widget_id;

  if (!id || !/^\d+$/.test(id)) {
    return;
  }

  try {
    guild.value = await $fetch<DiscordGuild>(
      `https://discord.com/api/guilds/${id}/widget.json`,
      { signal: controller.signal, timeout: 10000, retry: 0 },
    );
  } catch {
    guild.value = null;
  }
});
</script>

<template>
  <OfficialBox v-if="visible" :title="t('Discord')">
    <p v-if="guild">
      {{
        t(":count members online in :name.", {
          count: guild.presence_count ?? guild.members.length,
          name: guild.name,
        })
      }}
    </p>

    <p v-else>
      {{ t("Chat with other players and staff outside the hotel.") }}
    </p>

    <ul
      v-if="guild?.members.length"
      class="m-0 grid list-none grid-cols-6 gap-1.5 p-0"
    >
      <li
        v-for="member in guild.members.slice(0, 18)"
        :key="member.id"
        class="relative"
        :title="member.username"
      >
        <img
          class="block aspect-square w-full bg-[#0e3955]"
          :src="safeUrl(member.avatar_url)"
          :alt="member.username"
          loading="lazy"
        />
        <span
          class="absolute -right-0.5 -bottom-0.5 block size-2.5 border-2 border-solid border-[#0b6395]"
          :class="statusColors[member.status] || 'bg-[#8a9aa6]'"
          aria-hidden="true"
        ></span>
      </li>
    </ul>

    <a
      v-if="invite"
      :href="invite"
      target="_blank"
      rel="noopener"
      :class="officialButton"
      class="text-center"
    >
      {{ t("Join our Discord") }}
    </a>
  </OfficialBox>
</template>
