<script setup lang="ts">
const { t } = useLocale();

const { session, avatar } = useSession();

const friends = computed(() => session.user?.online_friends || []);
</script>

<template>
  <OfficialBox
    :title="
      friends.length
        ? t('Online friends (:count)', { count: friends.length })
        : t('Online friends')
    "
  >
    <ul
      v-if="friends.length"
      class="m-0 grid list-none grid-cols-[repeat(auto-fill,minmax(64px,1fr))] gap-x-2 gap-y-3 p-0"
    >
      <li v-for="friend in friends" :key="friend.id">
        <NuxtLink
          :to="`/home/${encodeURIComponent(friend.username)}`"
          class="group flex flex-col items-center gap-1 text-white hover:text-white"
          :title="friend.motto || friend.username"
        >
          <span
            class="relative block size-[54px] overflow-hidden rounded-full border-2 border-solid border-[#267b91] bg-[#02353c] shadow-[0_1px_0_2px_rgba(0,0,0,0.3)] after:absolute after:right-0.5 after:bottom-0.5 after:size-2.5 after:rounded-full after:border-2 after:border-solid after:border-[#02353c] after:bg-[#8eda55] after:content-['']"
          >
            <img
              class="absolute -top-0.5 left-1/2 max-w-none -translate-x-1/2"
              :src="
                avatar(friend, {
                  headonly: 1,
                  size: 'm',
                  direction: 2,
                  head_direction: 2,
                })
              "
              alt=""
            />
          </span>
          <span
            class="block w-full truncate text-center text-xs leading-[1.4] group-hover:underline"
          >
            {{ friend.username }}
          </span>
        </NuxtLink>
      </li>
    </ul>

    <p v-else>
      {{
        t(
          "None of your friends are online right now. Hop in and say hi to someone new!",
        )
      }}
    </p>
  </OfficialBox>
</template>
