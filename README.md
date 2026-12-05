# Game Hub: Sniper Assassin + Saltline

Repository này gom hai trò chơi độc lập, không trộn mã nguồn của chúng vào cùng một ứng dụng:

- **[Sniper Assassin 3D](./sniper-assassin/)** — prototype FPS bắn tỉa dùng Three.js và Vite.
- **[Saltline — Fable 5.2](./saltline/)** — FPS chạy trực tiếp trên trình duyệt, bản mirror từ [realcodebear/saltline-fable-5.2](https://github.com/realcodebear/saltline-fable-5.2).

## Chạy Sniper Assassin

```bash
cd sniper-assassin
npm install
npm run dev
```

Để build bản tĩnh:

```bash
npm run build
npm run preview
```

## Chạy Saltline

Saltline là một file HTML độc lập. Từ thư mục gốc repository:

```bash
python3 -m http.server 8731
```

Mở `http://localhost:8731/saltline/` trong trình duyệt. Trò chơi cần WebGL; nhấp vào màn hình để bắt đầu và cấp quyền khóa con trỏ.

## Bố cục

```
.
├── index.html              # Trang chọn trò chơi
├── sniper-assassin/        # Prototype Sniper Assassin
└── saltline/               # Saltline Fable 5.2
```

## Nguồn và ghi công

Saltline được giữ nguyên nội dung trò chơi từ bản mirror cộng đồng [realcodebear/saltline-fable-5.2](https://github.com/realcodebear/saltline-fable-5.2). README nguồn ghi nhận trò chơi được tạo bởi Claude Fable 5.2 trong quy trình do Felix Rieseberg thiết lập; tác giả gốc được ghi công tại [bài đăng gốc](https://x.com/felixrieseberg/status/2119925633564463609) và [artifact](https://claude.ai/artifact/BGY1SztrAYcJQHSsnHHGmp). Đây là bản mirror cộng đồng, không phải bản phát hành chính thức của Anthropic.

**Lưu ý giấy phép:** repository nguồn Saltline không công bố tệp LICENSE. Việc ghi nguồn không đồng nghĩa với việc cấp giấy phép sử dụng lại. Giữ nguyên ghi công và xác minh quyền phân phối trước khi phát hành công khai hoặc thương mại.