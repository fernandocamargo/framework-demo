export type SubscriptionState = {
  active: boolean;
  stop: () => void;
};
