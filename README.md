# 🦎 Chameleon Code

**Chameleon Code** は、Claude Agent SDKを使用した美しいTypeScript製のCLIツールです。Claude Codeのクローンとして、洗練されたインターフェースと拡張性の高いアーキテクチャを提供します。

## ✨ 特徴

- 🎨 **美しいUI**: Inkを使用した洗練されたCLIインターフェース
- ⚡️ **高速**: TypeScriptとESMで構築された軽量アーキテクチャ
- 🔧 **カスタマイズ可能**: テーマ、キーバインド、モードの設定が可能
- 🌐 **日本語サポート**: 完全な日本語UI対応
- 🔌 **拡張可能**: プラグインシステム（開発予定）

## 📦 インストール

```bash
npm install -g chameleon-code
```

または、開発モードで:

```bash
git clone https://github.com/yourusername/chameleon-code.git
cd chameleon-code
npm install
npm run dev
```

## 🚀 使い方

### 基本的なチャット

```bash
chameleon chat
```

または単に:

```bash
chameleon
```

### モード指定

```bash
# デフォルトモード（確認しながら実行）
chameleon chat --mode default

# 自動モード（自動実行）
chameleon chat --mode auto

# プランモード（計画のみ）
chameleon chat --mode plan
```

### モデル指定

```bash
chameleon chat --model claude-opus-4-20250514
```

## ⚙️ 設定

### API キーの設定

環境変数で設定:

```bash
export ANTHROPIC_API_KEY="your-api-key"
```

または、設定ファイルで:

```json
// .chameleonrc または ~/.chameleonrc
{
  "apiKey": "your-api-key",
  "model": "claude-sonnet-4-20250514",
  "mode": "default",
  "autoApprove": false
}
```

### 設定ファイルの場所

Chameleon Codeは以下の順序で設定ファイルを探します:

1. `./chameleonrc`
2. `./.chameleonrc.json`
3. `~/.chameleonrc`
4. `~/.chameleonrc.json`

## 🎯 開発ロードマップ

### Phase 1: 基本CLI構造 ✅
- [x] プロジェクトセットアップ
- [x] 基本的なコマンド構造
- [x] Claude Agent SDK統合
- [x] シンプルなUI

### Phase 2: Ink UIの実装 🚧
- [x] メインAppコンポーネント
- [x] StatusBar
- [x] MessageList
- [x] InputBox
- [x] ToolUseView
- [ ] カラースキームの完成
- [ ] テーマシステム

### Phase 3: ツール使用の可視化 📋
- [ ] ファイル編集の差分表示
- [ ] Bashコマンド実行のログ
- [ ] 確認プロンプト
- [ ] エラーハンドリング

### Phase 4: 高度なUI機能 📋
- [ ] モード切り替え
- [ ] Ctrl+R 履歴検索
- [ ] Tab補完
- [ ] マルチペイン表示

### Phase 5: 設定とカスタマイズ 📋
- [ ] `chameleon init` コマンド
- [ ] カスタムテーマ
- [ ] キーバインド設定

### Phase 6: 公開準備 📋
- [ ] テストスイート
- [ ] CI/CD
- [ ] npm公開

## 🏗️ アーキテクチャ

```
src/
├── cli.tsx              # CLIエントリーポイント
├── commands/
│   └── chat.tsx         # チャットコマンド
├── ui/
│   ├── App.tsx          # メインUIコンポーネント
│   ├── StatusBar.tsx    # ステータスバー
│   ├── MessageList.tsx  # メッセージ一覧
│   ├── InputBox.tsx     # 入力欄
│   └── ToolUseView.tsx  # ツール使用表示
├── agent/
│   └── client.ts        # Claude Agent SDKラッパー
├── config/
│   └── loader.ts        # 設定読み込み
├── utils/
│   └── colors.ts        # カラースキーム
└── types/
    └── index.ts         # 型定義
```

## 🛠️ 開発

### 開発モードで起動

```bash
npm run dev
```

### ビルド

```bash
npm run build
```

### テスト

```bash
npm test
```

### リント

```bash
npm run lint
```

### フォーマット

```bash
npm run format
```

## 📝 技術スタック

- **TypeScript**: メイン開発言語
- **@anthropic-ai/sdk**: Claude API クライアント
- **Ink**: React for CLI
- **Commander**: CLIフレームワーク
- **Chalk**: カラーリング
- **tsx**: TypeScript実行
- **tsup**: ビルドツール
- **vitest**: テストフレームワーク

## 🤝 コントリビューション

コントリビューションを歓迎します！プルリクエストやイシューをお気軽にお送りください。

## 📄 ライセンス

MIT

## 🙏 謝辞

このプロジェクトは [Claude Code](https://claude.com/claude-code) からインスピレーションを受けています。

---

Made with ❤️ and 🦎
# chameleon-cli
