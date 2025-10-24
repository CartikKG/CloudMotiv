import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface AnalysisPanelProps {
  onReferenceClick: (refNumber: number) => void;
  activeReference: number | null;
}

const AnalysisPanel = ({ onReferenceClick, activeReference }: AnalysisPanelProps) => {
  const Reference = ({ num }: { num: number }) => (
    <button
      onClick={() => onReferenceClick(num)}
      className={`inline-flex items-center justify-center w-6 h-6 rounded-full text-xs font-semibold transition-all duration-200 cursor-pointer
        ${activeReference === num 
          ? 'bg-highlight text-highlight-foreground ring-2 ring-highlight ring-offset-2' 
          : 'bg-primary text-primary-foreground hover:bg-primary/90 hover:scale-110'
        }`}
    >
      {num}
    </button>
  );

  return (
    <div className="flex flex-col h-full bg-background">
      {/* Header */}
      <div className="px-6 py-4 border-b border-[hsl(var(--panel-border))]">
        <div className="flex items-center gap-3 mb-2">
          <h1 className="text-2xl font-bold text-foreground">Analysis</h1>
          <Badge variant="secondary" className="font-semibold">
            Q2 2025
          </Badge>
        </div>
        <p className="text-sm text-muted-foreground">
          A.P. Møller - Mærsk Interim Report Analysis
        </p>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-auto px-6 py-6">
        <Card className="p-6 space-y-6">
          {/* Main Analysis */}
          <div className="space-y-4">
            <h2 className="text-xl font-bold text-foreground">Executive Summary</h2>
            <p className="text-base leading-relaxed text-foreground">
              No extraordinary or one-off items affecting EBITDA were reported in Maersk's Q2 2025 results. 
              The report explicitly notes that EBITDA improvements stemmed from operational performance—including 
              volume growth, cost control, and margin improvement across Ocean, Logistics & Services, and 
              Terminals segments <Reference num={1} /> <Reference num={2} />. Gains or losses from asset sales, 
              which could qualify as extraordinary items, are shown separately under EBIT and not included in EBITDA. 
              The gain on sale of non-current assets was USD 25m in Q2 2025, significantly lower than USD 208m 
              in Q2 2024, but these affect EBIT, not EBITDA <Reference num={3} />. Hence, Q2 2025 EBITDA reflects 
              core operating activities without one-off extraordinary adjustments.
            </p>
          </div>

          {/* Findings */}
          <div className="space-y-4">
            <h2 className="text-xl font-bold text-foreground">Key Findings</h2>
            
            <div className="space-y-4">
              <Card className="p-4 bg-muted/50 border-l-4 border-l-primary">
                <div className="flex items-start gap-3">
                  <Reference num={1} />
                  <div className="flex-1">
                    <h3 className="font-semibold text-foreground mb-2">Page 3 — Highlights Q2 2025</h3>
                    <p className="text-sm text-foreground/90">
                      EBITDA increase (USD 2.3bn vs USD 2.1bn prior year) attributed to operational improvements; 
                      no mention of extraordinary or one-off items.
                    </p>
                  </div>
                </div>
              </Card>

              <Card className="p-4 bg-muted/50 border-l-4 border-l-primary">
                <div className="flex items-start gap-3">
                  <Reference num={2} />
                  <div className="flex-1">
                    <h3 className="font-semibold text-foreground mb-2">Page 5 — Review Q2 2025</h3>
                    <p className="text-sm text-foreground/90">
                      EBITDA rise driven by higher revenue and cost control across all segments; 
                      no extraordinary gains or losses included.
                    </p>
                  </div>
                </div>
              </Card>

              <Card className="p-4 bg-muted/50 border-l-4 border-l-highlight">
                <div className="flex items-start gap-3">
                  <Reference num={3} />
                  <div className="flex-1">
                    <h3 className="font-semibold text-foreground mb-2">Page 15 — Condensed Income Statement</h3>
                    <p className="text-sm text-foreground/90">
                      <span className="font-semibold">Gain on sale of non-current assets</span> USD 25m 
                      (vs USD 208m prior year) reported separately below EBITDA; therefore, not part of EBITDA.
                    </p>
                    {activeReference === 3 && (
                      <div className="mt-3 p-3 bg-highlight/20 rounded-md border border-highlight">
                        <p className="text-xs font-medium text-highlight-foreground">
                          💡 Click reference [3] highlights this line item in the PDF
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </Card>
            </div>
          </div>

          {/* Supporting Evidence */}
          <div className="space-y-3">
            <h2 className="text-xl font-bold text-foreground">Supporting Evidence</h2>
            <Card className="p-4 bg-accent/10 border-accent">
              <p className="text-sm text-foreground/90">
                <span className="font-semibold">Source:</span> A.P. Møller – Mærsk Q2 2025 Interim Report 
                (7 Aug 2025)
              </p>
            </Card>
          </div>

          {/* Instructions */}
          <div className="mt-8 p-4 bg-primary/5 rounded-lg border border-primary/20">
            <p className="text-sm text-muted-foreground">
              <span className="font-semibold text-foreground">💡 Tip:</span> Click on any reference number 
              to view and highlight the corresponding section in the PDF document.
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default AnalysisPanel;
