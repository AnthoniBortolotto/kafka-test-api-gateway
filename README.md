# Kafka Learning Project - API Gateway

A NestJS-based API Gateway that demonstrates Kafka integration for microservices communication. This project serves as a learning exercise to understand how to implement event-driven architecture using Apache Kafka.

## 🚀 Project Overview

This API Gateway acts as an entry point for order creation requests and communicates with a billing service through Kafka messaging. It demonstrates:

- **Event-Driven Architecture**: Using Kafka for asynchronous communication
- **Microservices Pattern**: API Gateway pattern with service separation
- **NestJS Integration**: Leveraging NestJS microservices module
- **TypeScript**: Full TypeScript implementation with proper typing

## 🏗️ Architecture

```
Client Request → API Gateway → Kafka → Billing Service
```

The API Gateway receives order creation requests and publishes `order_created` events to Kafka, which are then consumed by the billing service.

## 📋 Features

- **Order Creation Endpoint**: REST API to create orders
- **Kafka Integration**: Event publishing using KafkaJS
- **Type Safety**: Full TypeScript implementation with DTOs and Events
- **Microservices Ready**: Configured for Kafka transport

## 🛠️ Tech Stack

- **Framework**: NestJS
- **Language**: TypeScript
- **Message Broker**: Apache Kafka
- **Kafka Client**: KafkaJS
- **Package Manager**: pnpm

## 📦 Dependencies

### Core Dependencies
- `@nestjs/common` - NestJS core functionality
- `@nestjs/microservices` - Microservices support
- `kafkajs` - Kafka client for Node.js
- `rxjs` - Reactive programming

### Development Dependencies
- `@nestjs/cli` - NestJS CLI tools
- `typescript` - TypeScript compiler
- `jest` - Testing framework
- `eslint` & `prettier` - Code quality tools

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- pnpm (or npm/yarn)
- Apache Kafka running on `localhost:9092`

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd api-gateway
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   ```

3. **Start Kafka** (if not already running)
   ```bash
   # Start Zookeeper
   bin/zookeeper-server-start.sh config/zookeeper.properties
   
   # Start Kafka
   bin/kafka-server-start.sh config/server.properties
   ```

4. **Run the application**
   ```bash
   # Development mode
   pnpm run start:dev
   
   # Production mode
   pnpm run build
   pnpm run start:prod
   ```

The API Gateway will be available at `http://localhost:3000`

## 📡 API Endpoints

### Create Order

**POST** `/`

Creates a new order and publishes an event to Kafka.

**Request Body:**
```json
{
  "userId": "user123",
  "price": 99.99
}
```

**Response:**
```json
{
  "message": "Order created"
}
```

**Example:**
```bash
curl -X POST http://localhost:3000 \
  -H "Content-Type: application/json" \
  -d '{"userId": "user123", "price": 99.99}'
```

## 🏛️ Project Structure

```
src/
├── app.controller.ts          # Main controller handling HTTP requests
├── app.service.ts            # Business logic and Kafka event publishing
├── app.module.ts             # Application module with Kafka configuration
├── main.ts                   # Application entry point
├── dtos/
│   └── create-order-request.dto.ts  # Data Transfer Object for order creation
└── events/
    └── order-created.event.ts       # Event class for order creation
```

## 🔧 Configuration

### Kafka Configuration

The Kafka client is configured in `app.module.ts`:

```typescript
{
  name: 'BILLING_SERVICE',
  transport: Transport.KAFKA,
  options: {
    client: {
      clientId: 'billing',
      brokers: ['localhost:9092'],
    },
    consumer: {
      groupId: 'billing-consumer',
    },
  },
}
```

### Environment Variables

You can customize the Kafka configuration by setting environment variables:

- `KAFKA_BROKERS`: Comma-separated list of Kafka brokers (default: `localhost:9092`)
- `KAFKA_CLIENT_ID`: Client ID for the Kafka producer (default: `billing`)
- `KAFKA_GROUP_ID`: Consumer group ID (default: `billing-consumer`)

## 🧪 Testing

```bash
# Unit tests
pnpm run test

# E2E tests
pnpm run test:e2e

# Test coverage
pnpm run test:cov

# Watch mode
pnpm run test:watch
```

## 📝 Available Scripts

- `pnpm run build` - Build the application
- `pnpm run start` - Start the application
- `pnpm run start:dev` - Start in development mode with hot reload
- `pnpm run start:debug` - Start in debug mode
- `pnpm run start:prod` - Start in production mode
- `pnpm run lint` - Run ESLint
- `pnpm run format` - Format code with Prettier

## 🔍 Learning Objectives

This project helps you understand:

1. **Event-Driven Architecture**: How to decouple services using events
2. **Kafka Integration**: Setting up Kafka producers in NestJS
3. **Microservices Communication**: Asynchronous service-to-service communication
4. **NestJS Microservices**: Using the `@nestjs/microservices` module
5. **TypeScript Best Practices**: Proper typing with DTOs and Events

## 🚧 Next Steps

To extend this learning project, consider:

1. **Add a Consumer**: Create a billing service that consumes the `order_created` events
2. **Error Handling**: Implement proper error handling and retry mechanisms
3. **Event Sourcing**: Store events in a database for audit trails
4. **Monitoring**: Add logging and metrics for Kafka operations
5. **Docker**: Containerize the application with Docker Compose
6. **Schema Registry**: Implement Avro schemas for event serialization

## 🤝 Contributing

This is a learning project, but feel free to:
- Report issues
- Suggest improvements
- Add new features
- Improve documentation

## 📚 Resources

- [NestJS Documentation](https://docs.nestjs.com/)
- [KafkaJS Documentation](https://kafka.js.org/)
- [Apache Kafka Documentation](https://kafka.apache.org/documentation/)
- [Microservices Patterns](https://microservices.io/)

## 📄 License

This project is for educational purposes. Feel free to use it for learning and experimentation.
