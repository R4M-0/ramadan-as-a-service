# 🌙 Ramadan as a Service

<div align="center">

**تم تعبئة الكرش بنجاح - The Ultimate Ramadan Meme API** 🎉

A NestJS-powered REST API that serves random Ramadan memes because the internet needs more halal humor.

</div>

## 📖 Description

Ramadan as a Service (RaaS) is a microservice dedicated to spreading joy during the holy month by serving random Ramadan-themed memes and images. Built with NestJS and TypeScript, this API delivers premium "تم تعبئة الكرش بنجاح" content to your applications.

## ✨ Features

- 🎲 **Random Image Endpoint**: Get a random Ramadan meme with every request
- 🚀 **Built with NestJS**: Modern, scalable TypeScript framework
- 📁 **File-based Storage**: Simple image management in the `images/` directory
- 🔄 **Hot Reload**: Development mode with instant updates
- 🎯 **RESTful API**: Clean and simple endpoints

## 🚀 API Endpoints

### `GET /`
Health check endpoint that returns a welcome message.

**Response:**
```
Ramadan Karim!
```

### `GET /random-image`
Returns a random Ramadan-themed image from the collection.

**Response:**
- **Success (200)**: Returns image file (`.jpg`, `.jpeg`, `.png`, `.gif`, `.webp`)
- **Error (404)**: 
  ```json
  {
    "message": "No images available"
  }
  ```

**Example Usage:**
```bash
# Get a random image
curl http://localhost:3000/random-image

# Use in HTML
<img src="http://localhost:3000/random-image" alt="Random Ramadan Meme" />

# Download with wget
wget http://localhost:3000/random-image -O ramadan-meme.webp
```

## 📋 Prerequisites

- Node.js (v16 or higher)
- npm or yarn

## 🛠️ Installation

```bash
# Clone the repository
git clone https://github.com/R4M-0/ramadan-as-a-service
cd ramadan-as-a-service

# Install dependencies
npm install
```

## 🏃 Running the Application

```bash
# Development mode (with hot reload)
npm run start:dev

# Production mode
npm run start:prod

# Debug mode
npm run start:debug
```

The application will start on `http://localhost:3000`

## 🖼️ Adding More Images

Simply drop your Ramadan memes into the `images/` directory! Supported formats:
- `.jpg` / `.jpeg`
- `.png`
- `.gif`
- `.webp`

The API will automatically pick them up and serve them randomly.

## 🧪 Testing

The API will automatically pick them up and serve them randomly.

## 🧪 Testing

```bash
# Unit tests
npm run test

# E2E tests
npm run test:e2e

# Test coverage
npm run test:cov
```

## 📦 Build

```bash
# Build for production
npm run build
```

## 🏗️ Project Structure

```
ramadan-as-a-service/
├── images/                    # Your awesome Ramadan memes
│   ├── *.webp
│   └── *.gif
├── src/
│   ├── images/               # Images module
│   │   ├── images.controller.ts
│   │   ├── images.service.ts
│   │   └── images.module.ts
│   ├── app.controller.ts     # Root controller
│   ├── app.service.ts        # Root service
│   ├── app.module.ts         # Main application module
│   └── main.ts               # Application entry point
├── test/                     # E2E tests
├── package.json
└── README.md
```

## 🛠️ Tech Stack

- **Framework**: [NestJS](https://nestjs.com/) v11
- **Runtime**: Node.js
- **Language**: TypeScript
- **Testing**: Jest
- **Linting**: ESLint + Prettier

## 📝 Scripts

| Script | Description |
|--------|-------------|
| `npm run start` | Start the application |
| `npm run start:dev` | Start in development mode with hot reload |
| `npm run start:prod` | Start in production mode |
| `npm run build` | Build the application |
| `npm run test` | Run unit tests |
| `npm run test:e2e` | Run end-to-end tests |
| `npm run lint` | Lint and fix code |
| `npm run format` | Format code with Prettier |

## 🌟 Use Cases

- **Ramadan Countdown Apps**: Spice up your countdown with random memes
- **Islamic Community Platforms**: Add some humor to your forums
- **Mobile Apps**: Integrate as a random image feed
- **Discord/Slack Bots**: Command-based meme delivery
- **Web Dashboards**: Dynamic background images during Ramadan

## 🤝 Contributing

Contributions are welcome! Feel free to:
1. Fork the repository
2. Add more hilarious Ramadan memes to `images/`
3. Create new features or endpoints
4. Submit a pull request

## 📄 License

This project is licensed under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- Thanks to all the meme creators keeping the Ramadan spirit alive
- Built with ❤️ using [NestJS](https://nestjs.com/)
- Special shoutout to the "تم تعبئة الكرش بنجاح" community

---

<div align="center">

**Made with 🌙 during Ramadan**

رمضان كريم 

</div>
