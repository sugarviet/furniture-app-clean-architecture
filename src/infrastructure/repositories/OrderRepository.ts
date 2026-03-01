import { injectable } from 'inversify';
import { IOrderRepository } from '../../domain/repositories/IOrderRepository';
import { Order, OrderStatus } from '../../domain/entities/Order';

@injectable()
export class OrderRepository implements IOrderRepository {
  private orders: Order[] = [];

  async findById(id: string): Promise<Order | null> {
    return this.orders.find(o => o.id === id) || null;
  }

  async findByUserId(userId: string): Promise<Order[]> {
    return this.orders.filter(o => o.userId === userId);
  }

  async findByStatus(status: OrderStatus): Promise<Order[]> {
    return this.orders.filter(o => o.status === status);
  }

  async create(orderData: Omit<Order, 'id' | 'createdAt' | 'updatedAt'>): Promise<Order> {
    const order: Order = {
      ...orderData,
      id: Math.random().toString(36).substring(7),
      createdAt: new Date(),
      updatedAt: new Date()
    };
    
    this.orders.push(order);
    return order;
  }

  async update(id: string, orderData: Partial<Order>): Promise<Order> {
    const index = this.orders.findIndex(o => o.id === id);
    if (index === -1) {
      throw new Error('Order not found');
    }

    const updatedOrder = {
      ...this.orders[index],
      ...orderData,
      updatedAt: new Date()
    };

    this.orders[index] = updatedOrder;
    return updatedOrder;
  }

  async delete(id: string): Promise<void> {
    const index = this.orders.findIndex(o => o.id === id);
    if (index === -1) {
      throw new Error('Order not found');
    }
    
    this.orders.splice(index, 1);
  }
}
