# DMG 布局模板

`ds_store` 是 DMG 内 `.DS_Store` 的模板，由 `dmgbuild` 生成，构建脚本会复制为 staging 目录的
`.DS_Store`（`tools/build-macos-dmg.sh`），因此打包时不依赖 Finder / AppleScript。

- 窗口：660×420
- 图标：`Applications` 在 (180, 190)，`Chatters.app` 在 (480, 190)，大小 100px
- 视图：icon-view，隐藏状态栏/工具栏/侧栏

## 重新生成（仅维护者）

```bash
python3 -m venv .venv-dmg
.venv-dmg/bin/pip install dmgbuild

mkdir -p /tmp/dmg-template/Chatters.app
cd /tmp/dmg-template
ln -s /Applications Applications
cp /path/to/chatter/tools/dmg/settings.py .
/path/to/chatter/.venv-dmg/bin/dmgbuild -s settings.py "Chatters" template.dmg

hdiutil attach -nobrowse template.dmg
cp "/Volumes/Chatters/.DS_Store" /path/to/chatter/tools/dmg/ds_store
hdiutil detach "/Volumes/Chatters"
```
