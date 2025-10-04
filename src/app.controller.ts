import { Body, Controller, Get, Post } from '@nestjs/common';
import { AppService } from './app.service';
import { createOrderRequestDto } from './dtos/create-order-request.dto';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Post()
  createOrder(@Body() createOrderRequest: createOrderRequestDto) {
    return this.appService.createOrder(createOrderRequest);
  }
}
