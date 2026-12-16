import { read } from "@/services/flags/helpers/configuration";

export default ({
  className,
  flags: { deletions, largeChangeAt, liveMap, stockCount },
  handlers: {
    chooseDeletions,
    chooseLargeChangeAt,
    chooseLiveMap,
    chooseStockCount,
  },
  i18n: {
    admins,
    deletions: deletionsLabel,
    everyone,
    intro,
    largeChangeAt: largeChangeLabel,
    liveMap: liveMapLabel,
    moderators,
    nobody,
    off,
    on,
    paused,
    soon,
    stockCount: stockCountLabel,
    usual,
    value,
  },
  intl: { formatNumber },
  pending: {
    chooseDeletions: changingDeletions,
    chooseLargeChangeAt: changingLargeChangeAt,
    chooseLiveMap: changingLiveMap,
    chooseStockCount: changingStockCount,
  },
}) => (
  <section
    className={className}
    aria-busy={
      changingDeletions ||
      changingLargeChangeAt ||
      changingLiveMap ||
      changingStockCount ||
      undefined
    }
  >
    <p>{intro}</p>
    <div itemType="https://schema.org/PropertyValue" itemScope>
      <label>
        <span itemProp="name">{deletionsLabel}</span>
        <select defaultValue={read("deletions")} onChange={chooseDeletions}>
          <option value="on">{on}</option>
          <option value="off">{paused}</option>
        </select>
      </label>
      <code itemProp="propertyID">deletions</code>
      <p itemProp="value">{value({ value: deletions ? on : off })}</p>
    </div>
    <div itemType="https://schema.org/PropertyValue" itemScope>
      <label>
        <span itemProp="name">{largeChangeLabel}</span>
        <select
          defaultValue={read("largeChangeAt")}
          onChange={chooseLargeChangeAt}
        >
          <option value="moderators">{moderators}</option>
          <option value="soon">{soon}</option>
          <option value="usual">{usual}</option>
        </select>
      </label>
      <code itemProp="propertyID">largeChangeAt</code>
      <p itemProp="value">
        {value({
          value: formatNumber(largeChangeAt / 100, { style: "percent" }),
        })}
      </p>
    </div>
    <div itemType="https://schema.org/PropertyValue" itemScope>
      <label>
        <span itemProp="name">{liveMapLabel}</span>
        <select defaultValue={read("liveMap")} onChange={chooseLiveMap}>
          <option value="off">{off}</option>
          <option value="on">{on}</option>
        </select>
      </label>
      <code itemProp="propertyID">liveMap</code>
      <p itemProp="value">{value({ value: liveMap ? on : off })}</p>
    </div>
    <div itemType="https://schema.org/PropertyValue" itemScope>
      <label>
        <span itemProp="name">{stockCountLabel}</span>
        <select defaultValue={read("stockCount")} onChange={chooseStockCount}>
          <option value="admins">{admins}</option>
          <option value="everyone">{everyone}</option>
          <option value="nobody">{nobody}</option>
        </select>
      </label>
      <code itemProp="propertyID">stockCount</code>
      <p itemProp="value">{value({ value: stockCount ? on : off })}</p>
    </div>
  </section>
);
