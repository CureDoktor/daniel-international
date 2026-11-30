"use client";
import React from "react";
import { useState, useEffect } from "react";
import Navbartwo from "../components/Navbartwo";
import CategoryScores from "../components/CategoryScores";
import Footer from "../components/Footer";

export default function Checkout() {
  const [parsedTestResult, setParsedTest] = useState("");
  useEffect(() => {
    var parsedTest = "";
    const testResult = localStorage.getItem("finalScoreEQ");
    if (testResult) {
      parsedTest = JSON.parse(testResult);
    }

    setParsedTest(parsedTest);
  }, []);

  return (
    <div className="relative overflow-x-clip">
      <div className="lab-grid lab-grid-fade pointer-events-none absolute inset-x-0 top-0 h-[700px]" />
      <Navbartwo />
      <div className="relative mx-auto max-w-[1000px] px-4 pb-24 pt-12 text-ink md:pt-16">
        <p className="lab-label">Report · Emotional intelligence</p>
        <h1 className="mb-10 mt-2 text-[44px] font-semibold leading-none tracking-[-0.03em] md:text-[64px]">
          Your EQ results
        </h1>
        <CategoryScores
          emotionalResult={parsedTestResult.emotional}
          selfResult={parsedTestResult.self}
          socialResult={parsedTestResult.social}
          relationshipResult={parsedTestResult.relationship}
          adaptableResult={parsedTestResult.adaptable}
          totalResult={parsedTestResult.totalScore}
        />
      </div>
      <Footer />
    </div>
  );
}
