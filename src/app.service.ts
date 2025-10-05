import { Inject, Injectable } from '@nestjs/common';
import { createOrderRequestDto } from './dtos/create-order-request.dto';
import { ClientKafka } from '@nestjs/microservices';
import { OrderCreatedEvent } from './events/order-created.event';

@Injectable()
export class AppService {
  constructor(
    @Inject('BILLING_SERVICE') private readonly billingClient: ClientKafka,
  ) {}
  async createOrder({ price, userId }: createOrderRequestDto) {
    await this.billingClient.emit(
      'order_created',
      new OrderCreatedEvent('123', userId, price),
    );
    return { message: 'Order created' };
  }
}
