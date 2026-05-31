"use client";

import React, { useState, useCallback, useMemo } from "react";
import BarChartSection from "@/components/BarChartSection";
import styles from "./page.module.css";

type PayoutType = "Quarterly" | "Half yearly" | "Yearly" | "At Maturity";

export default function FDCalculator() {
  const [depositAmount, setDepositAmount] = useState(100000);
  const [rateOfReturn, setRateOfReturn] = useState(7);
  const [interestPayout, setInterestPayout] = useState<PayoutType>("Quarterly");
  const [timePeriod, setTimePeriod] = useState(5);

  const payoutOptions: PayoutType[] = [
    "Quarterly",
    "Half yearly",
    "Yearly",
    "At Maturity",
  ];

  const compoundingFrequency = useMemo(() => {
    switch (interestPayout) {
      case "Quarterly":
        return 4;
      case "Half yearly":
        return 2;
      case "Yearly":
        return 1;
      case "At Maturity":
        return 1;
      default:
        return 4;
    }
  }, [interestPayout]);

  const calculateFD = useCallback(() => {
    const P = depositAmount;
    const r = rateOfReturn / 100;
    const n = compoundingFrequency;
    const t = timePeriod;

    if (interestPayout === "At Maturity") {
      const maturityAmount = P * Math.pow(1 + r / n, n * t);
      return {
        maturityAmount: Math.round(maturityAmount),
        interestEarned: Math.round(maturityAmount - P),
      };
    }

    const maturityAmount = P * Math.pow(1 + r / n, n * t);
    return {
      maturityAmount: Math.round(maturityAmount),
      interestEarned: Math.round(maturityAmount - P),
    };
  }, [depositAmount, rateOfReturn, compoundingFrequency, timePeriod, interestPayout]);

  const { maturityAmount, interestEarned } = calculateFD();

  const cumulativeRate = useMemo(() => {
    const r = rateOfReturn / 100;
    const n = compoundingFrequency;
    const effectiveRate = (Math.pow(1 + r / n, n) - 1) * 100;
    return effectiveRate.toFixed(2);
  }, [rateOfReturn, compoundingFrequency]);

  const chartData = useMemo(() => {
    const data = [];
    const P = depositAmount;
    const r = rateOfReturn / 100;
    const n = compoundingFrequency;

    for (let year = 1; year <= timePeriod; year++) {
      const amount = P * Math.pow(1 + r / n, n * year);
      const interest = Math.round(amount - P);
      data.push({
        year: year.toString(),
        interest,
        isSelected: year === timePeriod,
      });
    }
    return data;
  }, [depositAmount, rateOfReturn, compoundingFrequency, timePeriod]);

  const formatCurrency = (val: number) => {
    return val.toLocaleString("en-IN");
  };

  const handleDepositChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseInt(e.target.value) || 0;
    setDepositAmount(Math.min(5000000, Math.max(10000, val)));
  };

  const handleRateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value) || 0;
    setRateOfReturn(Math.min(30, Math.max(5, val)));
  };

  const handleTimePeriodChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseInt(e.target.value) || 0;
    setTimePeriod(Math.min(50, Math.max(1, val)));
  };

  return (
    <main className={styles.container}>
      <div className={styles.wrapper}>
        <div className={styles.leftPanel}>
          <div className={styles.leftContent}>
            <h1 className={styles.title}>FD Calculator</h1>
            <p className={styles.subtitle}>
              Estimates how much your fixed deposit investment will grow over time.
            </p>

            <div className={styles.fieldGroup}>
              <div className={styles.fieldHeader}>
                <label className={styles.fieldLabel}>Deposit Amount (₹)</label>
                <div className={styles.fieldValueBox}>
                  <input
                    type="number"
                    id="deposit-amount-input"
                    value={depositAmount}
                    onChange={handleDepositChange}
                    className={styles.fieldValueInput}
                  />
                </div>
              </div>
              <input
                type="range"
                id="deposit-amount-slider"
                min={10000}
                max={5000000}
                step={1000}
                value={depositAmount}
                onChange={(e) => setDepositAmount(parseInt(e.target.value))}
                className={styles.slider}
                style={{
                  background: `linear-gradient(to right, #b08e6e ${((depositAmount - 10000) / (5000000 - 10000)) * 100}%, #e8e0de ${((depositAmount - 10000) / (5000000 - 10000)) * 100}%)`,
                }}
              />
              <div className={styles.sliderLabels}>
                <span>10000</span>
                <span>2445000</span>
                <span>5000000</span>
              </div>
            </div>

            <div className={styles.fieldGroup}>
              <div className={styles.fieldHeader}>
                <label className={styles.fieldLabel}>Rate Of Return (%)</label>
                <div className={styles.fieldValueBox}>
                  <input
                    type="number"
                    id="rate-of-return-input"
                    value={rateOfReturn}
                    onChange={handleRateChange}
                    className={styles.fieldValueInput}
                    step={0.1}
                  />
                </div>
              </div>
              <input
                type="range"
                id="rate-of-return-slider"
                min={5}
                max={30}
                step={0.1}
                value={rateOfReturn}
                onChange={(e) => setRateOfReturn(parseFloat(e.target.value))}
                className={styles.slider}
                style={{
                  background: `linear-gradient(to right, #b08e6e ${((rateOfReturn - 5) / (30 - 5)) * 100}%, #e8e0de ${((rateOfReturn - 5) / (30 - 5)) * 100}%)`,
                }}
              />
              <div className={styles.sliderLabels}>
                <span>5%</span>
                <span>17.5%</span>
                <span>30%</span>
              </div>
            </div>

            <div className={styles.fieldGroup}>
              <div className={styles.payoutHeader}>
                <label className={styles.fieldLabel}>Interest Payout</label>
                <div className={styles.payoutOptions}>
                  {payoutOptions.map((option) => (
                    <button
                      key={option}
                      id={`payout-${option.toLowerCase().replace(" ", "-")}`}
                      className={`${styles.payoutBtn} ${
                        interestPayout === option ? styles.payoutBtnActive : ""
                      }`}
                      onClick={() => setInterestPayout(option)}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>
              <p className={styles.cumulativeRate}>
                Cumulative Rate Of Return is{" "}
                <span className={styles.cumulativeRateValue}>{cumulativeRate}%</span>
              </p>
            </div>

            <div className={styles.fieldGroup}>
              <div className={styles.fieldHeader}>
                <label className={styles.fieldLabel}>Time Period (Years)</label>
                <div className={styles.fieldValueBox}>
                  <input
                    type="number"
                    id="time-period-input"
                    value={timePeriod}
                    onChange={handleTimePeriodChange}
                    className={styles.fieldValueInput}
                  />
                </div>
              </div>
              <input
                type="range"
                id="time-period-slider"
                min={1}
                max={50}
                step={1}
                value={timePeriod}
                onChange={(e) => setTimePeriod(parseInt(e.target.value))}
                className={styles.slider}
                style={{
                  background: `linear-gradient(to right, #b08e6e ${((timePeriod - 1) / (50 - 1)) * 100}%, #e8e0de ${((timePeriod - 1) / (50 - 1)) * 100}%)`,
                }}
              />
              <div className={styles.sliderLabels}>
                <span>1</span>
                <span>25</span>
                <span>50</span>
              </div>
            </div>

            <button id="calculate-btn" className={styles.calculateBtn}>
              Calculate
            </button>
          </div>
        </div>

        <div className={styles.rightPanel}>
          <div className={styles.rightContent}>
            <div className={styles.resultHeader}>
              <div className={styles.resultItem}>
                <p className={styles.resultLabel}>Maturity Amount</p>
                <p className={styles.resultValue}>₹{formatCurrency(maturityAmount)}</p>
              </div>
              <div className={styles.resultItem}>
                <p className={styles.resultLabel}>Interest Earned</p>
                <p className={styles.resultValue}>₹{formatCurrency(interestEarned)}</p>
              </div>
            </div>

            <div className={styles.chartContainer}>
              <BarChartSection data={chartData} />
            </div>

            <hr className={styles.separator} />

            <div className={styles.bottomCards}>
              <div className={styles.cardDark}>
                <span className={styles.personalBadge}>Personalised</span>
                <div className={styles.cardDarkContent}>
                  <h3 className={styles.cardDarkTitle}>
                    Check Suitable Products For Your Investment
                  </h3>
                  <p className={styles.cardDarkSubtitle}>Exclusively For You</p>
                </div>
                <div className={styles.cardArrow}>
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path
                      d="M4 12L12 4M12 4H5M12 4V11"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              </div>

              <div className={styles.cardLight}>
                <div className={styles.cardLightContent}>
                  <h3 className={styles.cardLightTitle}>
                    Need Help Finding Right Product?
                  </h3>
                  <p className={styles.cardLightSubtitle}>
                    Get Guidance From Wealth Manager
                  </p>
                </div>
                <div className={styles.cardArrowDark}>
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path
                      d="M4 12L12 4M12 4H5M12 4V11"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
