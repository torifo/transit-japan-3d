# Transit Japan 3D

<!-- tech-stack:start (auto-generated) -->
<p align="center">
  <img src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript">
  <img src="https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite">
  <img src="https://img.shields.io/badge/Node.js-5FA04E?style=for-the-badge&logo=nodedotjs&logoColor=white" alt="Node.js">
  <img src="https://img.shields.io/badge/MapLibre GL-396CB2?style=for-the-badge&logo=maplibre&logoColor=white" alt="MapLibre GL">
</p>
<!-- tech-stack:end -->

日本全国の公共交通を一枚の3D地図に描く可視化アプリです。
**鉄道・バス・航路・空路・索道**をオープンデータのみで描画し、**APIキーなし**で動作します。

**開く**: https://torifo.github.io/transit-japan-3d/

## 特徴

- **全国の交通網を一枚の地図に**: 鉄道路線・駅、バス路線・停留所（GTFS-JP 537フィード）、フェリー航路、国内空路（国際線は任意表示）、索道
- **モード特化ビュー**: 路線クリックまたはパネルの「→」から各モード特化表示へ切替。視点・強調スタイルを自動調整し、**URLで共有可能**（`&mode=rail` 等）
- **年代スライダー**: 1950年〜現在の鉄道網の変遷を表示（国土数値情報N05時系列）。空路は民間航空が再開した**1951年以降のみ**表示
- **車両アニメーション**: GTFS時刻表を路線形状沿いに補間して現在時刻の車両位置をアイコン描画（1×〜300×再生）。GTFS未提供の鉄道・航路・国内空路は想定速度・便数による**近似ダイヤ**で補完（`(近似運行)`/`(近似ダイヤ)` と明記）
- **駅の発車標・場所検索**: [api.transit.ls8h.com](https://api.transit.ls8h.com) 連携（キー不要）

## 使い方

```bash
npm install       # ルートで1回(workspaces: web, pipeline)
npm run dev       # → http://localhost:5173
```

生成済みデータはリポジトリに同梱しています。鉄道のデータを最新化する場合のみ `npm run pipeline` を実行します。

```bash
npm run pipeline  # 鉄道(路線・駅)のデータだけを再生成
npm test          # pipelineのテスト
npm run build     # 型チェック + 本番ビルド(web/dist)
```

鉄道の時系列・バス・航路・空路・索道・時刻表は、それぞれ個別のコマンドで再生成します。コマンドの一覧と、ちゅうバス等、gtfs-data.jp に無い事業者の追加取り込み手順は [docs/SETUP.md](docs/SETUP.md) を参照。

## 構成

| ディレクトリ | 内容 |
|---|---|
| `web/` | フロントエンド（MapLibre GL + deck.gl） |
| `pipeline/` | データ生成（国土数値情報・GTFS-JP・OSM → GeoJSON/時刻表JSON） |
| `docs/` | セットアップ・運用ガイド、設計ドキュメント |
| `specs/` | SDD仕様（requirements / design / tasks） |

## Deploy

GitHub Actions（[build.yml](.github/workflows/build.yml)）が `main` への push でテスト＋ビルドし、GitHub Pages へデプロイします。公開先は <https://torifo.github.io/transit-japan-3d/> です。サブパスで配信するため、リポジトリ変数 `BASE_PATH=/transit-japan-3d/` を設定しています（別のリポジトリ名・パスで公開する場合はこの変数を合わせます）。

## データ出典

本アプリは以下のオープンデータを加工して利用しています（地図上にも出典を表記）。

- [地理院タイル](https://maps.gsi.go.jp/development/ichiran.html)（国土地理院）
- 国土数値情報 N02（鉄道）・N05（鉄道時系列）・N09（航路）・S10b（空港間流通量）・C28（空港）（国土交通省）
- GTFS-JP各フィード（[GTFSデータリポジトリ](https://gtfs-data.jp/)、大半がCC BY 4.0。事業者名はデータの `op` フィールドに保持）
- 索道: © [OpenStreetMap](https://www.openstreetmap.org/copyright) contributors (ODbL)

非商用の公開を目的としたプロジェクトです。データの再利用時は各出典元のライセンスに従ってください。

## ライセンス

© 2026 torifo. All rights reserved.

無断での利用・改変・再配布はできません。

地図・交通のデータは、上の「データ出典」それぞれの利用条件に従います。
