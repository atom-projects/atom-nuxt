import type { Data } from "~/utils/api";

export function useOfficialHelpTickets() {
  const { api } = useApi();

  async function categories() {
    return (await api<Data<"SupportCategory">[]>("/support")).data;
  }

  async function openTickets() {
    const items: Data<"Ticket">[] = [];

    let nextPage = 1;

    let lastPage = 1;

    do {
      const result = await api<Data<"Ticket">[]>(
        `/support/tickets?open=1&page=${nextPage}`,
      );

      items.push(...result.data);

      lastPage = result.meta?.last_page || 1;

      nextPage++;
    } while (nextPage <= lastPage);

    return items;
  }

  return { categories, openTickets };
}
