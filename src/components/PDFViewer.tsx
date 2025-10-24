import { Button } from '@/components/ui/button';
import { ChevronLeft, ChevronRight, ZoomIn, ZoomOut } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Document, Page, pdfjs } from 'react-pdf';
import 'react-pdf/dist/esm/Page/AnnotationLayer.css';
import 'react-pdf/dist/esm/Page/TextLayer.css';

// Configure worker
pdfjs.GlobalWorkerOptions.workerSrc = `//unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;

interface PDFViewerProps {
  activeReference: number | null;
}

// Helpers to highlight matching text on the text layer
const escapeRegExp = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

function renderHighlighted(str: string, patterns: (RegExp | string)[]) {
  if (!patterns.length) return str;
  const sources = patterns.map((p) => (p instanceof RegExp ? p.source : escapeRegExp(p)));
  const regex = new RegExp(`(${sources.join('|')})`, 'gi');

  const parts = str.split(regex);
  if (parts.length === 1) return str;

  return parts.map((part, i) =>
    regex.test(part) ? (
      <mark key={i} className="bg-highlight/60 text-foreground rounded-[2px] px-0.5">
        {part}
      </mark>
    ) : (
      <span key={i}>{part}</span>
    ),
  );
}

const getActivePatterns = (ref: number | null, page: number) => {
  const map: Record<number, { page: number; patterns: (RegExp | string)[] }> = {
    1: { page: 3, patterns: [/Highlights\s*Q2\s*2025/i, /EBITDA/i] },
    2: { page: 5, patterns: [/Review\s*Q2\s*2025/i, /EBITDA/i] },
    3: { page: 15, patterns: [/Gain on sale of non-current assets/i, /Gain on sale/i] },
  };
  const cfg = ref ? map[ref] : undefined;
  return cfg && cfg.page === page ? cfg.patterns : null;
};

const PDFViewer = ({ activeReference }: PDFViewerProps) => {
  const [numPages, setNumPages] = useState<number>(0);
  const [pageNumber, setPageNumber] = useState<number>(15); // Start at page 15 (Condensed Income Statement)
  const [scale, setScale] = useState<number>(1);

  const onDocumentLoadSuccess = ({ numPages }: { numPages: number }) => {
    setNumPages(numPages);
  };

  useEffect(() => {
    if (activeReference === 1) {
      // Navigate to page 3 - Highlights Q2 2025
      setPageNumber(3);
    } else if (activeReference === 2) {
      // Navigate to page 5 - Review Q2 2025
      setPageNumber(5);
    } else if (activeReference === 3) {
      // Navigate to page 15 - Condensed Income Statement
      setPageNumber(15);
    }
  }, [activeReference]);

  const patterns = getActivePatterns(activeReference, pageNumber);

  return (
    <div className="flex flex-col h-full bg-[hsl(var(--pdf-bg))]">
      {/* PDF Controls */}
      <div className="flex items-center justify-between px-4 py-3 bg-card border-b border-[hsl(var(--panel-border))]">
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setPageNumber((page) => Math.max(1, page - 1))}
            disabled={pageNumber <= 1}
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <span className="text-sm font-medium min-w-[100px] text-center">
            Page {pageNumber} of {numPages}
          </span>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setPageNumber((page) => Math.min(numPages, page + 1))}
            disabled={pageNumber >= numPages}
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>

        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={() => setScale((s) => Math.max(0.5, s - 0.1))}>
            <ZoomOut className="h-4 w-4" />
          </Button>
          <span className="text-sm font-medium min-w-[60px] text-center">{Math.round(scale * 100)}%</span>
          <Button variant="outline" size="sm" onClick={() => setScale((s) => Math.min(2, s + 0.1))}>
            <ZoomIn className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* PDF Document */}
      <div className="flex-1 overflow-auto p-6">
        <div className="flex justify-center">
          <div className="relative bg-white shadow-lg">
            <Document
              file="/Maersk_Q2_2025_Interim_Report.pdf"
              onLoadSuccess={onDocumentLoadSuccess}
              loading={
                <div className="flex items-center justify-center h-[800px] w-[600px] bg-white">
                  <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
                    <p className="text-muted-foreground">Loading PDF...</p>
                  </div>
                </div>
              }
            >
              <Page
                pageNumber={pageNumber}
                scale={scale}
                renderTextLayer={true}
                renderAnnotationLayer={true}
                // @ts-expect-error - react-pdf customTextRenderer types are permissive
                customTextRenderer={({ str }: { str: string }) => (patterns ? renderHighlighted(str, patterns) : str)}
              />
            </Document>

            {/* Positional highlight overlay for reference [3] (kept for clarity on page 15) */}
            {activeReference === 3 && pageNumber === 15 && (
              <div
                className="absolute bg-highlight/40 border-2 border-highlight animate-pulse"
                style={{
                  top: `${36 * scale}%`,
                  left: `${8 * scale}%`,
                  width: `${19 * scale}%`,
                  height: `${2.5 * scale}%`,
                  transition: 'all 0.3s ease-in-out',
                  pointerEvents: 'none',
                }}
              />
            )}
            {activeReference === 2 && pageNumber === 5 && (
              <div
                className="absolute bg-highlight/40 border-2 border-highlight animate-pulse"
                style={{
                  top: `${45 * scale}%`,
                  left: `${7 * scale}%`,
                  width: `${42 * scale}%`,
                  height: `${4.5 * scale}%`,
                  transition: 'all 0.3s ease-in-out',
                  pointerEvents: 'none',
                }}
              />
            )}
            {activeReference === 1 && pageNumber === 3 && (
              <div
                className="absolute bg-highlight/40 border-2 border-highlight animate-pulse"
                style={{
                  top: `${18 * scale}%`,
                  left: `${7 * scale}%`,
                  width: `${42   * scale}%`,
                  height: `${4.8 * scale}%`,
                  transition: 'all 0.3s ease-in-out',
                  pointerEvents: 'none',
                }}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PDFViewer;
