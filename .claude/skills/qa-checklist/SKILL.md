---
name: qa-checklist
description: 東広島クラブHPの公開前チェックリストと報告形式。変更を公開（mainへマージ）する前の確認で使う。
---

# 公開前チェックリスト

自分では直さない。見つけた問題を報告するだけ。

## 1. 機械的チェック（先にBashでまとめて実行）
```bash
# data.js の構文
node -e "require('./site/js/data.js')" && echo "data.js OK"

# 内部リンク切れ（site/ 内の href/src が実在するか）
cd site && grep -rhoE '(href|src)="[^"#:]+' *.html | sed -E 's/.*="//' | sort -u | while read f; do [ -e "$f" ] || echo "リンク切れ: $f"; done; cd ..

# 【仮】の残り
grep -rn "【仮】" site/ | wc -l
```

## 2. 目で見るチェック
1. 会費ペイ申込ボタンが `SITE_DATA.applyUrl` を使っているか。`applyUrl` が `"#"` のままなら「要修正」
2. 未成年選手のフルネーム・顔写真・住所・学校名との組み合わせが無いか → あれば「重大」
3. 日付と曜日の食い違い、未来の日付の試合結果など、ありえない内容
4. 誤字脱字、表記ゆれ（例：「体験会」と「体験練習会」の混在）
5. 外部リンクに `target="_blank" rel="noopener"` が付いているか
6. 今回の変更点が依頼内容と合っているか（`git diff main --stat` で確認）

## 報告形式
```
【重大】（公開不可）
- ファイル名:行の目安 — 内容
【要修正】
- …
【軽微】
- …
【仮】残り：N箇所（主な場所：…）
```
問題が無ければ「公開OK（【仮】残りN箇所）」とだけ返す。
