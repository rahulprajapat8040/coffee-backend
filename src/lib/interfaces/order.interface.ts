import { Offer } from '../../modules/database/models/index.js';

export type PricingOffer = Pick<
  Offer,
  | 'id'
  | 'title'
  | 'targetType'
  | 'coffeeIds'
  | 'categoryIds'
  | 'discountPercentage'
>;
