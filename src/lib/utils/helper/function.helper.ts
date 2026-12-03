import { PricingOffer } from '../../interfaces/order.interface.js';
import { CommonQueryDTO } from '../dto/common-query.dto.js';
import { OfferTargetType } from '../enums/enum.js';

export const otpGenerator = (size: number) => {
  const value = Math.pow(10, size - 1);
  const otp = Math.floor(value + Math.random() * (9 * value));
  return String(otp);
};

export const responseSender = (
  message: string,
  status: number,
  success: boolean,
  data: object | [] | string | number | null | boolean,
) => {
  return { message, status, data, success };
};

export const generatePagination = <T>(
  data: { rows: T[]; count: number },
  page: number,
  limit: number,
) => {
  return {
    data: data.rows,
    pageInfo: {
      total: data.count,
      page: Number(page),
      totalPage: Math.ceil(data.count / limit),
      limit,
    },
  };
};

export const getPagination = (query: CommonQueryDTO) => {
  const page = query.page ?? 1;
  const limit = query.limit ?? 10;
  const offset = (page - 1) * limit;

  return {
    page,
    limit,
    offset,
  };
};

export function formatMessage(
  template: string,
  variables: Record<string, unknown>,
): string {
  return template.replace(/\{(\w+)\}/g, (match, key) => {
    const value = variables[key];

    if (value === undefined || value === null) {
      return match;
    }

    return String(value);
  });
}

export function getBestOfferForCoffee(
  coffeeId: string,
  categoryId: string,
  offers: PricingOffer[],
) {
  return offers.reduce<PricingOffer | null>((best, offer) => {
    const applies =
      offer.targetType === OfferTargetType.ALL_PRODUCTS ||
      (offer.targetType === OfferTargetType.SELECTED_COFFEES &&
        offer.coffeeIds.includes(coffeeId)) ||
      (offer.targetType === OfferTargetType.SELECTED_CATEGORIES &&
        offer.categoryIds.includes(categoryId));
    if (
      !applies ||
      (best &&
        Number(best.discountPercentage) >= Number(offer.discountPercentage))
    ) {
      return best;
    }
    return offer;
  }, null);
}

export function getOfferDiscountCents(
  priceCents: number,
  discountPercentage?: number | string,
) {
  if (discountPercentage === undefined) return 0;
  const percentage = Math.min(100, Math.max(0, Number(discountPercentage)));
  return Math.min(priceCents, Math.round((priceCents * percentage) / 100));
}
