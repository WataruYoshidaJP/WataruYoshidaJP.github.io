# 吉田航 個人サイト

公開先: https://wataruyoshidajp.github.io

ファイルを編集して保存（Commit）すると、数分で公開ページに反映されます。

| 変えたいもの | 編集するファイル |
| --- | --- |
| トップページのリンク | `index.md`（見出しは `_layouts/home.html`） |
| プロフィール | `profile.md` |
| 研究業績 | `research.md` |
| CV（PDF） | `_cv/cv.html` を直し、`node _cv/build.js` でPDFを作る |
| 記事 | `_posts` フォルダ |
| 色や文字の大きさ | `assets/style.css` |

## 記事を追加する

`_posts` フォルダに `2027-01-15-example.md` のような名前（日付-英数字.md）でファイルを作り、次の形で書きます。この例のURLは `/2027/01/example/` になります。

```
---
title: "記事のタイトル"
date: 2027-01-15 09:00:00 +0900
category: 研究
---

ここから本文を書きます。
```

カテゴリーは「研究」「読書」「教育」「その他」の4つで、それぞれ色が決まっています（`assets/style.css` の `.category`）。新しいカテゴリーを使うとグレーになります。

長い記事には目次を付けます。`category` の下に `toc: true` と書くと、大見出し（`##`）から自動で作られ、最初の大見出しの前に入ります。

公開日を未来の日付にすると、その日を過ぎて次に更新するまで表示されません。

## PDFや画像を追加する

`files` フォルダにアップロードし、本文に `[SLIDES](/files/ファイル名.pdf)` のように書くとリンクになります。

`wp-content/uploads` は、旧サイト（WordPress）のPDFと画像を以前と同じURLで置いているフォルダです。

## アクセス解析

Google アナリティクスの測定IDは `_config.yml` の `ga_id` に書いてあります。この行を消すと、計測が止まります。計測についての説明は `privacy.md` にあります。
