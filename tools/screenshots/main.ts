// 官网截图 harness：用真实 Vue 组件 + 注入 Pinia 状态渲染界面。
//
// 不属于产品运行时；用于在没有屏幕录制权限的环境里生成官网截图。
// 运行：vite --host 127.0.0.1，然后 Chrome headless 访问
// /tools/screenshots/index.html?view=devices|chat|settings&theme=light|dark
import { createApp, h } from "vue";
import { createPinia, setActivePinia } from "pinia";
import "../../src/App.vue"; // 加载 App.vue 里的全局变量与基础样式
import Chat from "../../src/views/Chat.vue";
import Settings from "../../src/views/Settings.vue";
import App from "../../src/App.vue";
import { useChatStore } from "../../src/stores/chat";
import { useDeviceStore } from "../../src/stores/devices";
import { useSettingsStore } from "../../src/stores/settings";
import { useTransferStore } from "../../src/stores/transfers";
import { useUpdaterStore } from "../../src/stores/updater";

(window as Window & { __CHATTERS_SCREENSHOT__?: boolean }).__CHATTERS_SCREENSHOT__ = true;

const params = new URLSearchParams(location.search);
const view = params.get("view") ?? "devices";
const theme = params.get("theme") === "dark" ? "dark" : "light";
const mobile = params.get("platform") === "android";
document.documentElement.dataset.theme = theme;

const pinia = createPinia();
setActivePinia(pinia);

const now = Date.now();
const local = {
  deviceId: "self-demo",
  name: "David's MacBook",
  discoveryPort: 28100,
  tcpPort: 28101,
  fingerprint: "A3F2-91C0",
  platform: mobile ? ("android" as const) : ("windows" as const),
};

const peer = {
  deviceId: "peer-demo",
  name: "PC-8f3a",
  addr: "192.168.1.8:28101",
  tcpPort: 28101,
  fingerprint: "7B21-4C9D",
};

const devices = useDeviceStore();
devices.local = local;
devices.devices = mobile
  ? [peer]
  : [
      peer,
      {
        deviceId: "peer-demo-2",
        name: "Living Room Mac mini",
        addr: "192.168.1.21:28101",
        tcpPort: 28101,
        fingerprint: "E4A0-62B8",
      },
    ];
devices.started = true;

const chat = useChatStore();
chat.messages = [
  {
    id: "demo-1",
    peerId: peer.deviceId,
    direction: "in",
    text: "设计稿我发你，顺便把压缩包也传过去。",
    ts: now - 1000 * 60 * 4,
    status: "delivered",
  },
  {
    id: "demo-2",
    peerId: peer.deviceId,
    direction: "out",
    text: "收到，正好在同一局域网，直接传。",
    ts: now - 1000 * 60 * 3,
    status: "delivered",
  },
  {
    id: "demo-3",
    peerId: peer.deviceId,
    direction: "in",
    text: "文件到了记得确认一下完整性。",
    ts: now - 1000 * 60 * 2,
    status: "delivered",
  },
];
chat.connected = [peer.deviceId];
chat.activePeer = peer.deviceId;

const transfers = useTransferStore();
transfers.items = [
  {
    transferId: "demo-transfer",
    peerId: peer.deviceId,
    direction: "receive",
    kind: "file",
    filename: "design-assets.zip",
    size: 18_432_000,
    transferred: 18_432_000,
    state: "done",
    path: "/Users/demo/Downloads/design-assets.zip",
    error: null,
    ts: now - 1000 * 60 * 2,
  },
];

const settings = useSettingsStore();
settings.settings = {
  deviceId: local.deviceId,
  nickname: local.name,
  discoveryPort: 28100,
  tcpPort: 28101,
  downloadDir: "/Users/demo/Downloads/Chatters",
  theme,
  autoAcceptImages: true,
  autoAcceptFiles: false,
  autoCleanEnabled: false,
  autoCleanDays: 7,
};
settings.loaded = true;

// 设置页截图的更新区块不要显示“移动端不支持自动更新”。
const updater = useUpdaterStore();
if (!mobile) {
  updater.status = {
    currentVersion: "1.0.0-rc.3",
    platform: "windows",
    portable: false,
    bundle: "nsis",
    backupAvailable: false,
    pending: null,
    lastRollback: null,
  };
}

const root = document.querySelector("#app");
if (root) {
  // 直接挂 Chat/Settings 时补上 App 的 .app 布局，截图才有完整的桌面窗口高度。
  const Root =
    view === "chat"
      ? {
          render: () =>
            h("main", { class: "app" }, [h(Chat, { peerId: peer.deviceId, peerName: peer.name })]),
        }
      : view === "settings"
        ? { render: () => h("main", { class: "app" }, [h(Settings)]) }
        : App;
  createApp(Root).use(pinia).mount(root);
}
