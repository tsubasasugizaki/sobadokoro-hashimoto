# そば処橋本 リニューアルサイト

静的HTML/CSS/JavaScriptで構成したサイトです。

## ローカル確認

このフォルダで静的サーバーを起動してください。

```powershell
python -m http.server 4173
```

ブラウザで `http://127.0.0.1:4173/` を開きます。

## ページ

- `index.html` トップ
- `concept.html` 歴史とこだわり
- `menu.html` お品書き
- `shop.html` 店舗案内
- `access.html` アクセス
- `contact.html` お問い合わせ・FAQ
- `news-myouga.html` みょうがのざるそばのお知らせ
- `news-dashi.html` 香味野菜の出汁そばのお知らせ

## お知らせを追加する方法

1. `news-template.html` を複製し、`news-autumn.html` のような分かりやすい英数字のファイル名に変更します。
2. ファイル内の「差し替え」と書かれた日付・見出し・本文・画像を編集します。
3. 公開時に `<meta name="robots" content="noindex,nofollow">` を削除します。
4. `index.html` の「季節のお知らせ」に新しい記事へのリンクを追加します。
5. 公開する記事のURLを `sitemap.xml` に追加します。

`news-template.html` 自体は検索結果に表示されない設定です。
