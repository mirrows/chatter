// 极简 i18n（F53 / rules.md R3.3）：首版仅中文，结构上预留多语言目录。
// 组件内不得硬编码用户可见文案，必须通过 t() 取词条。

/** 支持的语言；后续新增语言在此扩展。 */
export type Locale = "zh-CN";

/** 中文词条表。 */
const zhCN = {
  "app.title": "Chatters",
  "common.ok": "确定",
  "common.cancel": "取消",
  "error.unknown": "操作失败，请稍后重试",
  "error.logHint": "错误日志",
  "error.logOpen": "查看错误日志",
  "error.logOpenFailed": "打开错误日志失败",
  "device.title": "局域网设备",
  "device.count": "在线 {count} 台",
  "device.editName": "修改设备名称",
  "device.editNameMessage": "输入自定义名称；留空则恢复对方的默认昵称。",
  "device.editNamePlaceholder": "设备名称",
  "device.empty": "正在扫描局域网… 未发现其他设备",
  "device.local": "本机：{name}",
  "device.editLocalName": "修改本机名称",
  "device.editLocalNameMessage": "改名后本机立即显示；其他设备将在下次连接时看到新名称。",
  "device.editLocalNameEmpty": "本机名称不能为空",
  "device.editLocalNameSaved": "本机名称已更新，其他设备下次连接时生效",
  "device.editLocalNameFailed": "修改本机名称失败",
  "device.aliasSaved": "设备名称已更新",
  "share.pending": "已收到分享：{summary}，点选设备即可发送",
  "share.dismiss": "取消",
  "share.sent": "分享内容已发送",
  "share.failed": "分享内容发送失败",
  "device.fingerprint": "指纹 {code}",
  "device.open": "开始聊天",
  "device.addByIp": "添加设备",
  "device.addPlaceholder": "输入对方 IP，如 192.168.1.10:28101",
  "device.notice.up": "{name} 已上线",
  "device.notice.down": "{name} 已下线",
  "chat.back": "返回设备列表",
  "chat.title": "与 {name} 的会话",
  "chat.empty": "还没有消息，说点什么吧",
  "chat.placeholder": "输入消息，Ctrl+Enter 发送",
  "chat.placeholderMobile": "输入消息",
  "chat.send": "发送",
  "chat.retry": "重发",
  "chat.connected": "已连接",
  "chat.disconnected": "未连接（发送时自动连接）",
  "chat.reconnecting": "正在重连…（第 {attempt} 次）",
  "chat.error": "发送失败：{reason}",
  "chat.status.sending": "发送中",
  "chat.status.delivered": "已送达",
  "chat.status.failed": "发送失败",
  "chat.attachImage": "发送图片",
  "chat.preparingFile": "正在准备文件…（文件越大耗时越久）",
  "chat.attachFile": "发送文件",
  "transfer.state.pending": "等待确认",
  "transfer.state.offered": "等待对方确认",
  "transfer.state.transferring": "传输中",
  "transfer.state.done": "已完成",
  "transfer.state.failed": "传输失败",
  "transfer.state.cancelled": "已取消",
  "transfer.state.rejected": "已拒绝",
  "transfer.accept": "接受",
  "transfer.waiting": "待接收",
  "transfer.reject": "拒绝",
  "transfer.cancel": "取消",
  "transfer.retry": "重试",
  "transfer.speed": "{speed}",
  "transfer.remaining": "剩余 {time}",
  "transfer.direction.send": "发送",
  "transfer.direction.receive": "接收",
  "transfer.open": "打开文件",
  "transfer.reveal": "打开所在文件夹",
  "transfer.saveAs": "另存为",
  "transfer.progress": "{percent}%",
  "transfer.previewUnavailable": "图片预览不可用",
  "transfer.previewTooLarge": "图片较大，请用「打开文件」查看",
  "transfer.previewPending": "图片尚未接收完成",
  "transfer.previewMissing": "图片文件已不存在",
  "transfer.previewUnknown": "无法加载预览",
  "transfer.sourceMissing": "源文件已被移动或删除",
  "transfer.receivedMissing": "文件已被清理，如需重新获取请让对方重新发送",
  "transfer.openFailed": "打开文件失败",
  "transfer.saveFailed": "保存文件失败",
  "nav.devices": "设备",
  "nav.settings": "设置",
  "chat.copy": "复制",
  "chat.copied": "已复制",
  "chat.copyFailed": "复制失败",
  "chat.pasteFailed": "粘贴图片失败：{reason}",
  "chat.transferFailed": "操作失败：{reason}",
  "chat.folderNotSupported": "请将文件夹压缩为 zip 后发送（已忽略 {count} 个文件夹）",
  "chat.dropHint": "可直接把文件或图片拖到窗口发送",
  "chat.clearHistory": "清空本会话记录",
  "chat.clearHistoryConfirm": "将清空与该设备的全部聊天记录（含文件记录），确定继续吗？",
  "chat.cleared": "本会话记录已清空",
  "chat.newMessages": "以下为新消息",
  "chat.loadingMore": "正在加载更早的消息…",
  "chat.noMore": "没有更多了",
  "settings.title": "设置",
  "settings.nickname": "设备昵称",
  "settings.deviceId": "设备 ID",
  "settings.downloadDir": "下载目录",
  "settings.downloadDirLocked": "移动端下载目录固定在应用私有目录，无法修改",
  "settings.openFolder": "打开文件夹",
  "settings.changeDir": "点击更改下载目录",
  "settings.clearHistoryConfirm": "将删除全部聊天记录（下载目录内的文件保留），此操作不可恢复。",
  "settings.clearHistoryConfirmFiles":
    "将删除全部聊天记录，并删除下载目录内的全部文件，此操作不可恢复。",
  "settings.discoveryPort": "发现端口（UDP）",
  "settings.tcpPort": "通信端口（TCP）",
  "settings.theme": "主题",
  "settings.theme.light": "浅色",
  "settings.theme.dark": "深色",
  "settings.autoImages": "自动接收图片",
  "settings.autoFiles": "自动接收文件",
  "settings.autoClean": "定时清理",
  "settings.autoCleanLabel": "开启自动清理",
  "settings.autoCleanUnit": "天",
  "settings.autoCleanHint":
    "超过保留天数的接收文件会在每次打开应用时自动删除。请及时用「另存为」备份重要文件，否则这些文件会持续占用手机存储空间。",
  "settings.autostart": "开机自启",
  "settings.save": "保存设置",
  "settings.saved": "设置已保存",
  "settings.restart": "端口已修改，重启应用后生效",
  "settings.clearHistory": "清空全部历史",
  "settings.deleteFiles": "清空历史时同时删除已接收文件",
  "settings.historyCleared": "历史已清空",
  "settings.historyClearedWithFiles": "历史已清空，并删除 {count} 个文件",
  "settings.portsHint": "端口修改需重启应用；两端发现端口需一致",
  "settings.update": "版本与更新",
  "settings.version": "当前版本",
  "settings.checkUpdate": "检查更新",
  "settings.installUpdate": "下载并安装",
  "settings.rollback": "回滚到上一版本",
  "settings.rollbackConfirm": "将退出应用，并用备份的旧版本覆盖当前程序，确定继续吗？",
  "settings.releasesHint": "移动端不支持自动更新，请到 GitHub Releases 下载新版 APK 覆盖安装",
  "settings.portableHint": "当前为免安装版，自动更新仅支持安装版；请到 GitHub Releases 下载新版本",
  "settings.desktopManualHint": "当前平台暂不支持自动更新，请到 GitHub Releases 下载新版本",
  "settings.linuxManualHint":
    "Linux 仅 AppImage 支持自动更新；deb/rpm 请到 GitHub Releases 下载新版本",
  "settings.openReleases": "打开发布页",
  "settings.openReleasesFailed": "无法打开浏览器，请手动访问 GitHub Releases",
  "settings.copyReleasesLink": "复制下载链接",
  "settings.releasesLinkCopied": "下载链接已复制",
  "update.checking": "正在检查更新…",
  "update.latest": "已是最新版本",
  "update.available": "发现新版本 {version}",
  "update.availableToast": "发现新版本 {version}，可在「设置 → 版本与更新」安装",
  "update.downloading": "正在下载更新 {progress}%",
  "update.downloadingUnknown": "正在下载更新…",
  "update.installing": "正在安装更新，完成后自动重启…",
  "update.failed": "更新失败：{reason}",
  "update.rolledBack": "新版本 {from} 无法正常启动，已自动回滚到 {to}",
  "update.rollbackNoBackup":
    "当前版本已被标记为需要回滚，但本地没有可用的旧版本备份，请到 Releases 手动安装上一版本",
  "update.rollingBack": "正在回滚，应用将重新启动…",
  "update.notSupported": "当前平台请手动下载安装包",
} as const;

/** 文案 key（由中文词条表推导，写错 key 会在编译期报错）。 */
export type MessageKey = keyof typeof zhCN;

/** 语言 → 词条表。 */
const catalogs: Record<Locale, Record<MessageKey, string>> = {
  "zh-CN": zhCN,
};

let currentLocale: Locale = "zh-CN";

/** 设置当前语言（设置页在 M4 提供入口）。 */
export function setLocale(locale: Locale): void {
  currentLocale = locale;
}

/** 读取当前语言。 */
export function getLocale(): Locale {
  return currentLocale;
}

/**
 * 取一条文案，支持 `{name}` 形式的占位符。
 *
 * 运行时遇到未知 key 或缺失参数时保留原样（返回 key 或占位符本身），
 * 保证界面不会因为漏词条而空白。
 */
export function t(key: MessageKey, params?: Record<string, string | number>): string {
  const table = catalogs[currentLocale] as Record<string, string>;
  const template = table[key] ?? key;
  if (!params) return template;
  return template.replace(/\{(\w+)\}/g, (placeholder, name: string) => {
    const value = params[name];
    return value === undefined ? placeholder : String(value);
  });
}
