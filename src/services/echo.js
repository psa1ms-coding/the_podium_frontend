import Echo from "laravel-echo";
import Pusher from "pusher-js";

window.Pusher = Pusher;

const echo = new Echo({
  broadcaster: "pusher",
  key: "local",

  wsHost: "127.0.0.1",
  wsPort: 8080,
  wssPort: 8080,

  forceTLS: false,
  encrypted: false,

  disableStats: true,

  cluster: "mt1", // IMPORTANT (prevents silent issues)

  enabledTransports: ["ws", "wss"],
});

export default echo;