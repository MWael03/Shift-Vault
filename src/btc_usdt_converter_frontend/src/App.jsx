import React from "react";

function StatBadge({ children, className = "" }) {
  return (
    <span className={`inline-flex items-center gap-2 rounded-full bg-slate-800/70 border border-slate-700 px-3 py-1 text-xs ${className}`}>
      {children}
    </span>
  );
}

function Section({ title, children, className = "" }) {
  return (
    <div className={`rounded-2xl bg-slate-900/60 backdrop-blur border border-slate-800 shadow-xl p-5 ${className}`}>
      {title && <h2 className="text-sm text-slate-400 mb-3">{title}</h2>}
      {children}
    </div>
  );
}

function FeatureCard({ icon, title, description, highlight = false }) {
  return (
    <div className={`p-4 rounded-xl border ${
      highlight 
        ? 'bg-gradient-to-br from-emerald-900/30 to-slate-900/60 border-emerald-700/50' 
        : 'bg-slate-800/40 border-slate-700'
    }`}>
      <div className="text-2xl mb-2">{icon}</div>
      <h3 className="font-semibold text-white mb-1">{title}</h3>
      <p className="text-sm text-slate-400">{description}</p>
    </div>
  );
}

function ComparisonRow({ feature, custodial, nonCustodial }) {
  return (
    <div className="grid grid-cols-3 gap-4 py-3 border-b border-slate-800/50 last:border-b-0">
      <div className="text-sm font-medium text-slate-200">{feature}</div>
      <div className="text-sm text-red-400 flex items-center gap-2">
        <span>❌</span> {custodial}
      </div>
      <div className="text-sm text-emerald-400 flex items-center gap-2">
        <span>✅</span> {nonCustodial}
      </div>
    </div>
  );
}

function NonCustodialWallet() {
  const [activeTab, setActiveTab] = React.useState("overview");
  const [portfolioValue, setPortfolioValue] = React.useState(140530);
  const [dailyChange, setDailyChange] = React.useState(2.34);
  const [activeModal, setActiveModal] = React.useState(null);
  const [buyAmount, setBuyAmount] = React.useState("");
  const [selectedAsset, setSelectedAsset] = React.useState("CIB");
  const [sellAmount, setSellAmount] = React.useState("");
  const [transferAmount, setTransferAmount] = React.useState("");
  const [transferAddress, setTransferAddress] = React.useState("");

  // Sample portfolio data with Egyptian and International assets
  const assets = [
    // Egyptian Assets
    { symbol: "CIB", name: "Commercial Intl Bank Egypt", balance: "500", value: 15000, change: 2.1, type: "egyptian-stock", currency: "EGP", flag: "🇪🇬" },
    { symbol: "ETEL", name: "Egyptian Co for Mobile Services", balance: "800", value: 12400, change: -0.8, type: "egyptian-stock", currency: "EGP", flag: "🇪🇬" },
    { symbol: "EGBE", name: "Egyptian Exchange", balance: "300", value: 8700, change: 1.5, type: "egyptian-stock", currency: "EGP", flag: "🇪🇬" },
    { symbol: "EGP-BOND", name: "Egypt Government Bonds 10Y", balance: "50", value: 9500, change: 0.3, type: "egyptian-bond", currency: "EGP", flag: "🇪🇬" },
    
    // International Assets
    { symbol: "AAPL", name: "Apple Inc.", balance: "25", value: 18750, change: 1.2, type: "us-stock", currency: "USD", flag: "🇺🇸" },
    { symbol: "MSFT", name: "Microsoft Corp", balance: "20", value: 16800, change: 0.8, type: "us-stock", currency: "USD", flag: "🇺🇸" },
    { symbol: "ASML", name: "ASML Holding NV", balance: "15", value: 12300, change: 2.3, type: "eu-stock", currency: "EUR", flag: "🇳🇱" },
    { symbol: "SAP", name: "SAP SE", balance: "30", value: 9600, change: -0.5, type: "eu-stock", currency: "EUR", flag: "🇩🇪" },
    { symbol: "TSM", name: "Taiwan Semiconductor", balance: "40", value: 8800, change: 1.8, type: "asia-stock", currency: "USD", flag: "🇹🇼" },
    { symbol: "SPY", name: "SPDR S&P 500 ETF", balance: "12", value: 7200, change: 0.6, type: "us-etf", currency: "USD", flag: "🇺🇸" },
    { symbol: "VTI", name: "Vanguard Total Stock Market", balance: "18", value: 6480, change: 0.4, type: "us-etf", currency: "USD", flag: "🇺🇸" },
    { symbol: "VXUS", name: "Vanguard Total Intl Stock", balance: "25", value: 5500, change: 1.1, type: "intl-etf", currency: "USD", flag: "🌍" }
  ];

  const features = [
    {
      icon: "🔐",
      title: "Your Keys, Your Assets",
      description: "Full control over your private keys means complete ownership of your Egyptian & international investments"
    },
    {
      icon: "🌍",
      title: "Global Market Access",
      description: "Trade Egyptian EGX stocks, US equities, European bonds, and Asian markets from one platform"
    },
    {
      icon: "💱",
      title: "Multi-Currency Support",
      description: "Seamlessly manage EGP, USD, EUR, and other currencies with real-time conversion"
    },
    {
      icon: "🏛️",
      title: "Traditional Assets",
      description: "Access stocks, bonds, ETFs, and mutual funds without traditional broker limitations"
    },
    {
      icon: "📊",
      title: "Egyptian Market Focus",
      description: "Direct access to EGX-listed companies like CIB, Vodafone Egypt, and government bonds"
    },
    {
      icon: "🛡️",
      title: "Regulatory Compliance",
      description: "Compliant with Egyptian Financial Regulatory Authority (FRA) and international standards"
    }
  ];

  const benefits = [
    {
      title: "Global Market Access",
      description: "Trade on Egyptian EGX, NYSE, NASDAQ, LSE, and European exchanges without geographic restrictions"
    },
    {
      title: "Lower Trading Costs",
      description: "Eliminate traditional broker fees, custodial charges, and currency conversion margins"
    },
    {
      title: "24/7 Portfolio Management",
      description: "Monitor and manage your Egyptian and international assets anytime, anywhere"
    },
    {
      title: "Currency Sovereignty",
      description: "Hold multiple currencies (EGP, USD, EUR) without bank account limitations or restrictions"
    },
    {
      title: "Direct Market Access",
      description: "Execute trades directly without intermediary delays or additional markup costs"
    },
    {
      title: "Regulatory Independence",
      description: "Access international markets without traditional banking and brokerage restrictions"
    }
  ];

  const handleAction = (action) => {
    setActiveModal(action);
  };

  const closeModal = () => {
    setActiveModal(null);
    setBuyAmount("");
    setSellAmount("");
    setTransferAmount("");
    setTransferAddress("");
  };

  const executeBuy = () => {
    if (buyAmount && selectedAsset) {
      alert(`✅ Buy order placed: ${buyAmount} shares of ${selectedAsset}`);
      closeModal();
    }
  };

  const executeSell = () => {
    if (sellAmount && selectedAsset) {
      alert(`✅ Sell order placed: ${sellAmount} shares of ${selectedAsset}`);
      closeModal();
    }
  };

  const executeTransfer = () => {
    if (transferAmount && transferAddress && selectedAsset) {
      alert(`✅ Transfer initiated: ${transferAmount} ${selectedAsset} to ${transferAddress}`);
      closeModal();
    }
  };

  return (
    <div className="min-h-screen relative">
      {/* Enhanced gradient background */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(1200px_600px_at_20%_-10%,rgba(16,185,129,0.25),transparent_60%),radial-gradient(1200px_600px_at_80%_110%,rgba(99,102,241,0.22),transparent_60%)]" />

      <div className="max-w-6xl mx-auto px-4 py-10 sm:py-16">
        {/* Header */}
        <header className="mb-8 sm:mb-12 text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-12 w-12 rounded-2xl bg-gradient-to-br from-emerald-500 to-emerald-600 grid place-items-center text-xl">
              🔐
            </div>
            <div className="text-4xl sm:text-5xl font-bold tracking-tight bg-gradient-to-r from-emerald-400 to-blue-400 bg-clip-text text-transparent">
              Shift Vault
            </div>
          </div>
          <h1 className="text-2xl sm:text-3xl font-semibold text-white mb-2">
            Global Traditional Finance - Non-Custodial Platform
          </h1>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Access Egyptian and international traditional finance markets with complete control. 
            Trade EGX stocks, US equities, European bonds, and global ETFs without custodial limitations.
          </p>
        </header>

        {/* Tab Navigation */}
        <div className="mb-8 flex flex-wrap justify-center gap-2">
          {[
            { id: "overview", label: "Portfolio Overview" },
            { id: "benefits", label: "Why Non-Custodial?" },
            { id: "comparison", label: "Custodial vs Non-Custodial" },
            { id: "features", label: "Features" }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                activeTab === tab.id
                  ? "bg-emerald-600 text-white shadow-lg"
                  : "bg-slate-800/50 text-slate-300 hover:bg-slate-700/50"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Portfolio Overview Tab */}
        {activeTab === "overview" && (
          <div className="space-y-6">
            {/* Portfolio Summary */}
            <Section>
              <div className="text-center mb-6">
                <div className="text-3xl font-bold text-white mb-1">
                  ${portfolioValue.toLocaleString()}
                </div>
                <div className="flex items-center justify-center gap-2">
                  <span className={`text-sm ${dailyChange >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                    {dailyChange >= 0 ? '↗' : '↘'} {Math.abs(dailyChange)}%
                  </span>
                  <StatBadge className="text-slate-300">24h</StatBadge>
                </div>
              </div>
            </Section>

            {/* Asset Holdings */}
            <Section title="Your Holdings">
              <div className="space-y-3">
                {assets.map((asset) => (
                  <div key={asset.symbol} className="flex items-center justify-between p-3 rounded-lg bg-slate-800/30 border border-slate-700/50">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-slate-700 flex items-center justify-center text-xs font-bold relative">
                        {asset.symbol.slice(0, 3)}
                        <span className="absolute -bottom-1 -right-1 text-xs">{asset.flag}</span>
                      </div>
                      <div>
                        <div className="font-medium text-white">{asset.name}</div>
                        <div className="text-xs text-slate-400">{asset.balance} shares • {asset.currency}</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-medium text-white">
                        {asset.currency === 'EGP' ? 'E£' : asset.currency === 'EUR' ? '€' : '$'}
                        {asset.value.toLocaleString()}
                      </div>
                      <div className={`text-xs ${asset.change >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                        {asset.change >= 0 ? '+' : ''}{asset.change}%
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Section>

            {/* Quick Actions */}
            <Section title="Quick Actions">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[
                  { label: "Buy Assets", icon: "💰", action: "buy" },
                  { label: "Sell Assets", icon: "💸", action: "sell" },
                  { label: "Transfer", icon: "🔄", action: "transfer" },
                  { label: "Dividends", icon: "💎", action: "dividends" }
                ].map((actionItem) => (
                  <button
                    key={actionItem.label}
                    onClick={() => handleAction(actionItem.action)}
                    className="p-3 rounded-lg bg-slate-800/50 hover:bg-slate-700/50 border border-slate-700 text-center transition-colors hover:scale-105 transform"
                  >
                    <div className="text-xl mb-1">{actionItem.icon}</div>
                    <div className="text-sm font-medium text-slate-200">{actionItem.label}</div>
                  </button>
                ))}
              </div>
            </Section>
          </div>
        )}

        {/* Benefits Tab */}
        {activeTab === "benefits" && (
          <div className="space-y-6">
            <Section>
              <h2 className="text-xl font-semibold text-white mb-4 text-center">
                Why Choose Non-Custodial Over Traditional Custodial Wallets?
              </h2>
              <div className="grid md:grid-cols-2 gap-4">
                {benefits.map((benefit, index) => (
                  <div key={index} className="p-4 rounded-lg bg-slate-800/30 border border-slate-700/50">
                    <h3 className="font-semibold text-emerald-400 mb-2">{benefit.title}</h3>
                    <p className="text-sm text-slate-300">{benefit.description}</p>
                  </div>
                ))}
              </div>
            </Section>

            {/* How It Helps Users */}
            <Section title="How Non-Custodial Wallets Transform Your Financial Experience">
              <div className="space-y-4">
                <div className="p-4 rounded-lg bg-gradient-to-r from-emerald-900/30 to-slate-900/30 border border-emerald-700/50">
                  <h3 className="font-semibold text-emerald-400 mb-2">🎯 Direct Market Access</h3>
                  <p className="text-slate-300 text-sm">
                    Trade directly on Egyptian EGX, US markets, and European exchanges without traditional 
                    broker intermediaries. Access CIB, ETEL, Apple, Microsoft and thousands of other assets.
                  </p>
                </div>
                
                <div className="p-4 rounded-lg bg-gradient-to-r from-blue-900/30 to-slate-900/30 border border-blue-700/50">
                  <h3 className="font-semibold text-blue-400 mb-2">💰 Multi-Currency Freedom</h3>
                  <p className="text-slate-300 text-sm">
                    Hold Egyptian Pounds, US Dollars, Euros, and other currencies without traditional 
                    banking restrictions. Execute cross-currency trades with minimal spreads.
                  </p>
                </div>
                
                <div className="p-4 rounded-lg bg-gradient-to-r from-purple-900/30 to-slate-900/30 border border-purple-700/50">
                  <h3 className="font-semibold text-purple-400 mb-2">🔒 Regulatory Compliance</h3>
                  <p className="text-slate-300 text-sm">
                    Fully compliant with Egyptian FRA regulations and international standards while 
                    maintaining your financial sovereignty and asset control.
                  </p>
                </div>
              </div>
            </Section>
          </div>
        )}

        {/* Comparison Tab */}
        {activeTab === "comparison" && (
          <Section>
            <h2 className="text-xl font-semibold text-white mb-6 text-center">
              Custodial vs Non-Custodial: The Clear Winner
            </h2>
            
            <div className="mb-4">
              <div className="grid grid-cols-3 gap-4 py-3 border-b-2 border-slate-700 font-semibold">
                <div className="text-slate-200">Feature</div>
                <div className="text-red-400">❌ Custodial Wallets</div>
                <div className="text-emerald-400">✅ Non-Custodial Wallets</div>
              </div>
            </div>

            <div className="space-y-0">
              <ComparisonRow 
                feature="Market Access"
                custodial="Limited to broker offerings"
                nonCustodial="Direct EGX, NYSE, NASDAQ access"
              />
              <ComparisonRow 
                feature="Trading Hours"
                custodial="Limited by market hours"
                nonCustodial="24/7 portfolio management"
              />
              <ComparisonRow 
                feature="Currency Exchange"
                custodial="High conversion fees"
                nonCustodial="Direct currency holdings"
              />
              <ComparisonRow 
                feature="International Assets"
                custodial="Restricted by local regulations"
                nonCustodial="Global market access"
              />
              <ComparisonRow 
                feature="Dividend Payments"
                custodial="Delayed and processed by broker"
                nonCustodial="Direct to your wallet"
              />
              <ComparisonRow 
                feature="Asset Ownership"
                custodial="Held in broker's name"
                nonCustodial="True ownership certificates"
              />
              <ComparisonRow 
                feature="Cross-Border Trading"
                custodial="Complex approval processes"
                nonCustodial="Seamless global trading"
              />
              <ComparisonRow 
                feature="Portfolio Flexibility"
                custodial="Limited product range"
                nonCustodial="Unlimited asset combinations"
              />
            </div>

            <div className="mt-6 p-4 rounded-lg bg-gradient-to-r from-emerald-900/40 to-slate-900/40 border border-emerald-700/50">
              <p className="text-center text-emerald-300 font-medium">
                💡 The choice is clear: Non-custodial wallets offer superior market access, lower costs, 
                and true ownership of your Egyptian and international traditional finance investments.
              </p>
            </div>
          </Section>
        )}

        {/* Features Tab */}
        {activeTab === "features" && (
          <div className="space-y-6">
            <Section title="Advanced Features for Modern Investors">
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {features.map((feature, index) => (
                  <FeatureCard
                    key={index}
                    icon={feature.icon}
                    title={feature.title}
                    description={feature.description}
                    highlight={index < 2}
                  />
                ))}
              </div>
            </Section>

            {/* Supported Assets */}
            <Section title="Supported Markets & Assets">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                {[
                  { category: "Egyptian EGX", count: "200+", icon: "🇪🇬", desc: "CIB, ETEL, ORA, EGBE" },
                  { category: "US Markets", count: "5K+", icon: "🇺🇸", desc: "NYSE, NASDAQ stocks" },
                  { category: "European Assets", count: "3K+", icon: "🇪🇺", desc: "LSE, Euronext, DAX" },
                  { category: "Global ETFs", count: "2K+", icon: "🌍", desc: "Index funds & sectors" }
                ].map((market) => (
                  <div key={market.category} className="text-center p-4 rounded-lg bg-slate-800/30 border border-slate-700/50">
                    <div className="text-2xl mb-2">{market.icon}</div>
                    <div className="font-semibold text-white">{market.count}</div>
                    <div className="text-xs text-slate-400 mb-1">{market.category}</div>
                    <div className="text-xs text-slate-500">{market.desc}</div>
                  </div>
                ))}
              </div>
              
              {/* Popular Egyptian Stocks */}
              <div className="grid md:grid-cols-2 gap-4">
                <div className="p-4 rounded-lg bg-gradient-to-r from-green-900/20 to-slate-900/40 border border-green-700/30">
                  <h3 className="font-semibold text-green-400 mb-3 flex items-center gap-2">
                    🇪🇬 Popular Egyptian Stocks
                  </h3>
                  <div className="space-y-2 text-sm text-slate-300">
                    <div className="flex justify-between">
                      <span>Commercial International Bank (CIB)</span>
                      <span className="text-green-400">+2.1%</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Egyptian Co for Mobile Services (ETEL)</span>
                      <span className="text-red-400">-0.8%</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Orascom Construction (OC)</span>
                      <span className="text-green-400">+1.3%</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Eastern Company (EAST)</span>
                      <span className="text-green-400">+0.7%</span>
                    </div>
                  </div>
                </div>
                
                <div className="p-4 rounded-lg bg-gradient-to-r from-blue-900/20 to-slate-900/40 border border-blue-700/30">
                  <h3 className="font-semibold text-blue-400 mb-3 flex items-center gap-2">
                    🌍 International Favorites
                  </h3>
                  <div className="space-y-2 text-sm text-slate-300">
                    <div className="flex justify-between">
                      <span>Apple Inc. (AAPL) 🇺🇸</span>
                      <span className="text-green-400">+1.2%</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Microsoft Corp (MSFT) 🇺🇸</span>
                      <span className="text-green-400">+0.8%</span>
                    </div>
                    <div className="flex justify-between">
                      <span>ASML Holding (ASML) 🇳🇱</span>
                      <span className="text-green-400">+2.3%</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Taiwan Semi (TSM) 🇹🇼</span>
                      <span className="text-green-400">+1.8%</span>
                    </div>
                  </div>
                </div>
              </div>
            </Section>

            {/* Security Features */}
            <Section title="Security & Compliance">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-3">
                  <h3 className="font-semibold text-white">🔐 Asset Security</h3>
                  <ul className="space-y-2 text-sm text-slate-300">
                    <li>• Multi-signature wallet architecture</li>
                    <li>• Hardware wallet integration (Ledger/Trezor)</li>
                    <li>• Encrypted private key storage</li>
                    <li>• Biometric authentication support</li>
                  </ul>
                </div>
                <div className="space-y-3">
                  <h3 className="font-semibold text-white">🛡️ Regulatory Compliance</h3>
                  <ul className="space-y-2 text-sm text-slate-300">
                    <li>• Egyptian FRA compliance</li>
                    <li>• SEC & European regulations</li>
                    <li>• Anti-money laundering (AML)</li>
                    <li>• Know Your Customer (KYC) optional</li>
                  </ul>
                </div>
              </div>
              
              <div className="mt-6 p-4 rounded-lg bg-gradient-to-r from-amber-900/20 to-slate-900/40 border border-amber-700/30">
                <h3 className="font-semibold text-amber-400 mb-2">🏛️ Multi-Currency Support</h3>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-sm text-slate-300">
                  <div className="flex items-center gap-2">
                    <span>🇪🇬</span> Egyptian Pound (EGP)
                  </div>
                  <div className="flex items-center gap-2">
                    <span>🇺🇸</span> US Dollar (USD)
                  </div>
                  <div className="flex items-center gap-2">
                    <span>🇪🇺</span> Euro (EUR)
                  </div>
                  <div className="flex items-center gap-2">
                    <span>🇬🇧</span> British Pound (GBP)
                  </div>
                </div>
              </div>
            </Section>
          </div>
        )}

        {/* Call to Action */}
        <div className="mt-12 text-center">
          <Section className="bg-gradient-to-r from-emerald-900/40 to-blue-900/40 border-emerald-700/50">
            <h2 className="text-2xl font-bold text-white mb-3">Ready to Access Global Markets?</h2>
            <p className="text-slate-300 mb-6 max-w-2xl mx-auto">
              Join Egyptian and international investors who have already made the switch to true financial independence. 
              Start trading Egyptian EGX and global markets today.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <button className="px-8 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-lg transition-colors">
                Start Trading
              </button>
              <button className="px-8 py-3 bg-slate-700 hover:bg-slate-600 text-white font-semibold rounded-lg transition-colors">
                View Markets
              </button>
            </div>
          </Section>
        </div>

        {/* Footer */}
        <p className="text-xs text-slate-500 mt-8 text-center">
          Trade Egyptian EGX and global markets with confidence. Regulatory compliant. Not financial advice - always do your own research.
        </p>

        {/* Modals */}
        {activeModal && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <div className="bg-slate-900 rounded-2xl border border-slate-700 p-6 max-w-md w-full max-h-[80vh] overflow-y-auto">
              {/* Buy Modal */}
              {activeModal === "buy" && (
                <>
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-xl font-bold text-white flex items-center gap-2">
                      💰 Buy Assets
                    </h3>
                    <button onClick={closeModal} className="text-slate-400 hover:text-white text-xl">
                      ×
                    </button>
                  </div>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm text-slate-300 mb-2">Select Asset</label>
                      <select
                        value={selectedAsset}
                        onChange={(e) => setSelectedAsset(e.target.value)}
                        className="w-full p-3 rounded-lg bg-slate-800 border border-slate-700 text-white focus:ring-2 focus:ring-emerald-500"
                      >
                        <option value="CIB">🇪🇬 CIB - Commercial International Bank</option>
                        <option value="AAPL">🇺🇸 AAPL - Apple Inc.</option>
                        <option value="MSFT">🇺🇸 MSFT - Microsoft Corp</option>
                        <option value="ASML">🇳🇱 ASML - ASML Holding NV</option>
                        <option value="SPY">🇺🇸 SPY - SPDR S&P 500 ETF</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm text-slate-300 mb-2">Number of Shares</label>
                      <input
                        type="number"
                        value={buyAmount}
                        onChange={(e) => setBuyAmount(e.target.value)}
                        placeholder="Enter amount..."
                        className="w-full p-3 rounded-lg bg-slate-800 border border-slate-700 text-white focus:ring-2 focus:ring-emerald-500"
                      />
                    </div>
                    <div className="flex gap-3">
                      <button
                        onClick={executeBuy}
                        className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-3 rounded-lg transition-colors"
                      >
                        Execute Buy Order
                      </button>
                      <button
                        onClick={closeModal}
                        className="flex-1 bg-slate-700 hover:bg-slate-600 text-white font-semibold py-3 rounded-lg transition-colors"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                </>
              )}

              {/* Sell Modal */}
              {activeModal === "sell" && (
                <>
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-xl font-bold text-white flex items-center gap-2">
                      💸 Sell Assets
                    </h3>
                    <button onClick={closeModal} className="text-slate-400 hover:text-white text-xl">
                      ×
                    </button>
                  </div>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm text-slate-300 mb-2">Select Asset to Sell</label>
                      <select
                        value={selectedAsset}
                        onChange={(e) => setSelectedAsset(e.target.value)}
                        className="w-full p-3 rounded-lg bg-slate-800 border border-slate-700 text-white focus:ring-2 focus:ring-emerald-500"
                      >
                        <option value="CIB">🇪🇬 CIB - 500 shares available</option>
                        <option value="AAPL">🇺🇸 AAPL - 25 shares available</option>
                        <option value="MSFT">🇺🇸 MSFT - 20 shares available</option>
                        <option value="ASML">🇳🇱 ASML - 15 shares available</option>
                        <option value="SPY">🇺🇸 SPY - 12 shares available</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm text-slate-300 mb-2">Number of Shares to Sell</label>
                      <input
                        type="number"
                        value={sellAmount}
                        onChange={(e) => setSellAmount(e.target.value)}
                        placeholder="Enter amount..."
                        className="w-full p-3 rounded-lg bg-slate-800 border border-slate-700 text-white focus:ring-2 focus:ring-emerald-500"
                      />
                    </div>
                    <div className="flex gap-3">
                      <button
                        onClick={executeSell}
                        className="flex-1 bg-red-600 hover:bg-red-700 text-white font-semibold py-3 rounded-lg transition-colors"
                      >
                        Execute Sell Order
                      </button>
                      <button
                        onClick={closeModal}
                        className="flex-1 bg-slate-700 hover:bg-slate-600 text-white font-semibold py-3 rounded-lg transition-colors"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                </>
              )}

              {/* Transfer Modal */}
              {activeModal === "transfer" && (
                <>
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-xl font-bold text-white flex items-center gap-2">
                      🔄 Transfer Assets
                    </h3>
                    <button onClick={closeModal} className="text-slate-400 hover:text-white text-xl">
                      ×
                    </button>
                  </div>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm text-slate-300 mb-2">Select Asset to Transfer</label>
                      <select
                        value={selectedAsset}
                        onChange={(e) => setSelectedAsset(e.target.value)}
                        className="w-full p-3 rounded-lg bg-slate-800 border border-slate-700 text-white focus:ring-2 focus:ring-emerald-500"
                      >
                        <option value="CIB">🇪🇬 CIB - Commercial International Bank</option>
                        <option value="AAPL">🇺🇸 AAPL - Apple Inc.</option>
                        <option value="MSFT">🇺🇸 MSFT - Microsoft Corp</option>
                        <option value="ASML">🇳🇱 ASML - ASML Holding NV</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm text-slate-300 mb-2">Amount to Transfer</label>
                      <input
                        type="number"
                        value={transferAmount}
                        onChange={(e) => setTransferAmount(e.target.value)}
                        placeholder="Enter amount..."
                        className="w-full p-3 rounded-lg bg-slate-800 border border-slate-700 text-white focus:ring-2 focus:ring-emerald-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm text-slate-300 mb-2">Recipient Wallet Address</label>
                      <input
                        type="text"
                        value={transferAddress}
                        onChange={(e) => setTransferAddress(e.target.value)}
                        placeholder="Enter wallet address..."
                        className="w-full p-3 rounded-lg bg-slate-800 border border-slate-700 text-white focus:ring-2 focus:ring-emerald-500"
                      />
                    </div>
                    <div className="flex gap-3">
                      <button
                        onClick={executeTransfer}
                        className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition-colors"
                      >
                        Execute Transfer
                      </button>
                      <button
                        onClick={closeModal}
                        className="flex-1 bg-slate-700 hover:bg-slate-600 text-white font-semibold py-3 rounded-lg transition-colors"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                </>
              )}

              {/* Dividends Modal */}
              {activeModal === "dividends" && (
                <>
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-xl font-bold text-white flex items-center gap-2">
                      💎 Dividend Information
                    </h3>
                    <button onClick={closeModal} className="text-slate-400 hover:text-white text-xl">
                      ×
                    </button>
                  </div>
                  <div className="space-y-4">
                    <div className="bg-slate-800/50 rounded-lg p-4">
                      <h4 className="font-semibold text-emerald-400 mb-3">Recent Dividend Payments</h4>
                      <div className="space-y-3">
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-slate-300">🇺🇸 AAPL Quarterly Dividend</span>
                          <span className="text-green-400 font-semibold">+$62.50</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-slate-300">🇺🇸 MSFT Quarterly Dividend</span>
                          <span className="text-green-400 font-semibold">+$55.20</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-slate-300">🇪🇬 CIB Annual Dividend</span>
                          <span className="text-green-400 font-semibold">+E£1,250</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="bg-slate-800/50 rounded-lg p-4">
                      <h4 className="font-semibold text-blue-400 mb-3">Upcoming Dividend Dates</h4>
                      <div className="space-y-2 text-sm text-slate-300">
                        <div>🇺🇸 SPY Ex-Dividend: March 15, 2025</div>
                        <div>🇳🇱 ASML Ex-Dividend: April 20, 2025</div>
                        <div>🇪🇬 ETEL Ex-Dividend: May 10, 2025</div>
                      </div>
                    </div>

                    <button
                      onClick={closeModal}
                      className="w-full bg-slate-700 hover:bg-slate-600 text-white font-semibold py-3 rounded-lg transition-colors"
                    >
                      Close
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default function App() {
  return <NonCustodialWallet />;
}