export function useOfficialAppModal() {
  const open = useState("official-app-modal", () => false);

  // Set before a signup, so the home page can greet the new player with the app popup.
  const welcome = useState("official-welcome", () => false);

  const login = useState("official-login-modal", () => false);

  return { open, welcome, login };
}
