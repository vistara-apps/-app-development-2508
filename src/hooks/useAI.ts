import { useState, useCallback } from 'react';
import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: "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",
  baseURL: "https://openrouter.ai/api/v1",
  dangerouslyAllowBrowser: true,
});

export const useAI = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const generateStrategy = useCallback(async (prompt: string) => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await openai.chat.completions.create({
        model: "google/gemini-2.0-flash-001",
        messages: [
          {
            role: "system",
            content: "You are an expert crypto trading strategy assistant. Generate trading strategies with clear entry/exit conditions, risk parameters, and technical indicators."
          },
          {
            role: "user",
            content: prompt
          }
        ],
        max_tokens: 1000,
        temperature: 0.7,
      });

      return response.choices[0]?.message?.content || "";
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "Failed to generate strategy";
      setError(errorMessage);
      throw new Error(errorMessage);
    } finally {
      setLoading(false);
    }
  }, []);

  const analyzeBacktest = useCallback(async (backtestData: any) => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await openai.chat.completions.create({
        model: "google/gemini-2.0-flash-001",
        messages: [
          {
            role: "system",
            content: "You are a trading performance analyst. Analyze backtest results and provide insights on strategy performance, risks, and recommendations."
          },
          {
            role: "user",
            content: `Analyze this backtest data: ${JSON.stringify(backtestData)}`
          }
        ],
        max_tokens: 800,
        temperature: 0.3,
      });

      return response.choices[0]?.message?.content || "";
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "Failed to analyze backtest";
      setError(errorMessage);
      throw new Error(errorMessage);
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    generateStrategy,
    analyzeBacktest,
    loading,
    error,
  };
};