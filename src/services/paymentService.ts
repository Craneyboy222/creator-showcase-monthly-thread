import Stripe from 'stripe';
import { logger } from '../utils/logger';

class PaymentService {
  private stripe: Stripe;

  constructor() {
    this.stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
      apiVersion: '2020-08-27',
    });
  }

  async createCharge(amount: number, currency: string, source: string) {
    try {
      const charge = await this.stripe.charges.create({
        amount,
        currency,
        source,
      });
      logger.info('Charge created successfully', charge);
      return charge;
    } catch (error) {
      logger.error('Error creating charge:', error);
      throw error;
    }
  }
}

export const paymentService = new PaymentService();