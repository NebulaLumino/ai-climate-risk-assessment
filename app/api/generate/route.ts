import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const apiKey = process.env.DEEPSEEK_API_KEY || '';

    const systemPrompt = `You are an expert climate risk analyst specializing in physical and transition risks for businesses and real estate. Generate a comprehensive climate risk assessment report in markdown format. Include: physical risk identification (flood, wildfire, heat, drought, sea level rise per ${body.scenario}), scenario-weighted impact quantification (RCP 4.5 vs 8.5), adaptation strategy with cost-benefit analysis, insurance gap analysis and recommended coverage, regulatory exposure timeline (SEC climate disclosure, EU taxonomy), and resilience investment priorities ranked by ROI. Format as a professional risk report with heat maps, risk matrices, and actionable recommendations.`;

    const userPrompt = `Generate a climate risk assessment for:\n\nAsset/Business Type: ${body.assetType}\nGeographic Location: ${body.location}\nAsset Lifespan: ${body.assetLifespan} years\nSupply Chain Exposure: ${body.supplyChainExposure}\nRegulatory Exposure: ${body.regulatoryExposure}\nInsurance Coverage: ${body.insuranceCoverage}\nScenario Analysis Preference: ${body.scenario}\n\nProvide a professional climate risk assessment report.`;

    const response = await fetch('https://api.deepseek.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'deepseek-chat',
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userPrompt },
        ],
        temperature: 0.7,
      }),
    });

    if (!response.ok) {
      const error = await response.text();
      return NextResponse.json({ error: `DeepSeek API error: ${error}` }, { status: 500 });
    }

    const data = await response.json();
    const report = data.choices?.[0]?.message?.content || 'No report generated.';
    return NextResponse.json({ report });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}