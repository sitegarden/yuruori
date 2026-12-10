# テンプレートの使い方

- 通常ページ: page.html.txt を pages/、play/、notes/ のいずれかの直下へコピーし、好きな名前の .html に変更する。
- ゲーム: game.html.txt と game.js.txt を同じ場所へコピーし、HTML の名前を変更する。JS を game.js に改名するか、HTML の PAGE_SCRIPT の位置にある script の参照先を変更する。既存ファイルを上書きしないこと。
- ページ名・説明・見出し・本文を差し替える。共通デザインは既存の style.css と assets/css/page-template.css から読み込む。
- ページをナビに表示したい場合は app.js の navLinks など関連する一覧を編集する。隠しページなら追加しなくてもよい。
- テンプレートは見本であり、そのまま公開ページとして使う必要はない。
