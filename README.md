# Sniper Assassin 3D

Game bắn tỉa 3D góc nhìn thứ nhất, xây dựng bằng **Three.js** và **Vite**. Repository được tổ chức theo kiến trúc modular để tách riêng engine loop, thế giới 3D, người chơi, vũ khí, mục tiêu, nhiệm vụ và giao diện.

## Yêu cầu

- Node.js 20.19+ hoặc 22.12+
- npm

## Cài đặt và chạy

```bash
npm install
npm run dev
```

Mở địa chỉ local do Vite in ra trong terminal.

## Kiểm tra bản production

```bash
npm run build
npm run preview
```

## Điều khiển

- **W / A / S / D**: di chuyển
- **Chuột**: xoay camera và ngắm
- **Nhấp chuột trái**: khóa chuột để bắt đầu; khi đã khóa thì nhấp để bắn
- **Q**: bật/tắt ống ngắm
- **ESC**: nhả chuột

## Cấu trúc mã nguồn

```text
src/
├── core/
│   ├── EventBus.js
│   ├── Game.js
│   └── GameLoop.js
├── missions/
│   └── MissionManager.js
├── player/
│   ├── InputController.js
│   └── PlayerController.js
├── scene/
│   ├── Environment.js
│   ├── Lighting.js
│   └── World.js
├── systems/
│   └── ScoreSystem.js
├── targets/
│   ├── Target.js
│   └── TargetManager.js
├── ui/
│   └── HUD.js
├── weapons/
│   ├── Scope.js
│   └── WeaponController.js
├── main.js
└── style.css
```

## Ranh giới module

- **core**: vòng đời game, event bus và vòng lặp cập nhật/render.
- **scene**: khởi tạo scene, ánh sáng và môi trường đô thị.
- **player**: tiếp nhận input, điều khiển camera và di chuyển FPS.
- **weapons**: chế độ ống ngắm và raycast bắn mục tiêu.
- **targets**: tạo, cập nhật và quản lý trạng thái mục tiêu.
- **missions**: theo dõi điều kiện hoàn thành nhiệm vụ.
- **systems**: tính điểm và các hệ thống gameplay độc lập.
- **ui**: hiển thị HUD, điểm số và trạng thái nhiệm vụ.

Các module phát thông báo qua `EventBus` thay vì phụ thuộc vòng tròn vào nhau. Tài nguyên hình ảnh/âm thanh bổ sung đặt trong `public/models`, `public/textures` và `public/audio`; các thư mục này được tạo khi thêm asset thực tế.

## Tính năng hiện có

- Thành phố 3D dựng bằng hình khối và ánh sáng đổ bóng.
- Camera FPS, Pointer Lock, WASD và giới hạn góc nhìn dọc.
- Ống ngắm có hiệu ứng zoom.
- Năm mục tiêu huấn luyện dạng hình khối/silhouette, chuyển động tuần tra nhẹ.
- Raycast, điểm số, số mục tiêu còn lại và điều kiện hoàn thành nhiệm vụ.
- Vòng lặp cập nhật dùng `WebGLRenderer.setAnimationLoop()`, delta time được giới hạn để tránh bước nhảy lớn sau khi tab bị treo.

## Giới hạn hiện tại

Đây vẫn là prototype gameplay. Chưa có mô hình súng/nhân vật chi tiết, hoạt ảnh, âm thanh, vật lý đạn, AI phát hiện người chơi, nhiều màn chơi hoặc lưu tiến trình. Những hệ thống này có thể được bổ sung vào các module tương ứng mà không phải dồn logic trở lại `main.js`.
