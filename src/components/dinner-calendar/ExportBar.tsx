"use client";

import React, { useState } from "react";
import { Printer, FileDown, Image, Share2, RotateCcw, Check, Copy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DayPlan } from "@/data/dinner-calendar-data";
import { toast } from "sonner";

interface ExportBarProps {
  days: DayPlan[];
  servings: number;
  onReset: () => void;
  targetRefId?: string; // ID of DOM container to capture for PNG/PDF
}

export const ExportBar: React.FC<ExportBarProps> = ({
  days,
  servings,
  onReset,
  targetRefId = "weekly-planner-container",
}) => {
  const [isExportingPng, setIsExportingPng] = useState(false);
  const [isExportingPdf, setIsExportingPdf] = useState(false);
  const [copied, setCopied] = useState(false);

  // Handle Print
  const handlePrint = () => {
    window.print();
  };

  // Handle PNG snapshot export
  const handleExportPng = async () => {
    try {
      setIsExportingPng(true);
      const { toPng } = await import("html-to-image");
      const node = document.getElementById(targetRefId);

      if (!node) {
        toast.error("Planner container not found for snapshot");
        return;
      }

      const dataUrl = await toPng(node, {
        cacheBust: true,
        backgroundColor: "#ffffff",
        quality: 0.95,
      });

      const link = document.createElement("a");
      link.download = `weekly-dinner-calendar-${new Date().toISOString().split("T")[0]}.png`;
      link.href = dataUrl;
      link.click();
      toast.success("PNG exported successfully! Perfect for Pinterest.");
    } catch (err) {
      console.error("PNG export error:", err);
      toast.error("Could not export PNG. Please try Print -> Save as PDF/Image.");
    } finally {
      setIsExportingPng(false);
    }
  };

  // Handle PDF export
  const handleExportPdf = async () => {
    try {
      setIsExportingPdf(true);
      const { toPng } = await import("html-to-image");
      const { jsPDF } = await import("jspdf");

      const node = document.getElementById(targetRefId);
      if (!node) {
        toast.error("Planner container not found for PDF export");
        return;
      }

      const dataUrl = await toPng(node, {
        cacheBust: true,
        backgroundColor: "#ffffff",
        quality: 0.95,
      });

      const pdf = new jsPDF({
        orientation: "portrait",
        unit: "mm",
        format: "a4",
      });

      const imgProps = pdf.getImageProperties(dataUrl);
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;

      pdf.addImage(dataUrl, "PNG", 0, 0, pdfWidth, pdfHeight);
      pdf.save(`weekly-dinner-calendar-${new Date().toISOString().split("T")[0]}.pdf`);
      toast.success("PDF exported successfully!");
    } catch (err) {
      console.error("PDF export error:", err);
      // Fallback to print dialog
      window.print();
    } finally {
      setIsExportingPdf(false);
    }
  };

  // Handle Copy / Share text summary
  const handleCopyShare = async () => {
    const textLines = [
      `📅 My Weekly Dinner Calendar (${servings} Servings)`,
      `------------------------------------------`,
      ...days.map((d) => `• ${d.dayName}: ${d.dishName || "Open Day"} ${d.calories ? `(${d.calories} kcal, ${d.protein}g protein)` : ""}${d.note ? ` - ${d.note}` : ""}`),
      `------------------------------------------`,
      `Created with Free Weekly Dinner Calendar & Planner: https://pandaexpressnutritioncalcu.com/dinner-calendar-planner`,
    ];

    const fullText = textLines.join("\n");

    try {
      await navigator.clipboard.writeText(fullText);
      setCopied(true);
      toast.success("Weekly dinner plan copied to clipboard!");
      setTimeout(() => setCopied(false), 2500);
    } catch (err) {
      console.error("Copy error:", err);
      toast.error("Failed to copy. Please select text manually.");
    }
  };

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-xl border border-border bg-card shadow-sm no-print">
      <div className="flex items-center gap-2 text-sm font-semibold text-foreground calculator-font">
        <Share2 className="h-4 w-4 text-primary" />
        <span>Export & Share Options:</span>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <Button
          variant="outline"
          size="sm"
          onClick={handlePrint}
          className="gap-1.5 text-xs h-8"
        >
          <Printer className="h-3.5 w-3.5" />
          Print
        </Button>

        <Button
          variant="outline"
          size="sm"
          onClick={handleExportPdf}
          disabled={isExportingPdf}
          className="gap-1.5 text-xs h-8"
        >
          <FileDown className="h-3.5 w-3.5 text-rose-600" />
          {isExportingPdf ? "Generating PDF..." : "Export PDF"}
        </Button>

        <Button
          variant="outline"
          size="sm"
          onClick={handleExportPng}
          disabled={isExportingPng}
          className="gap-1.5 text-xs h-8"
        >
          <Image className="h-3.5 w-3.5 text-amber-600" />
          {isExportingPng ? "Capturing..." : "Export PNG"}
        </Button>

        <Button
          variant="outline"
          size="sm"
          onClick={handleCopyShare}
          className="gap-1.5 text-xs h-8"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-emerald-600" />
              Copied!
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5 text-sky-600" />
              Copy Text Plan
            </>
          )}
        </Button>

        <Button
          variant="ghost"
          size="sm"
          onClick={onReset}
          className="gap-1.5 text-xs h-8 text-muted-foreground hover:text-destructive"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Reset Week
        </Button>
      </div>
    </div>
  );
};
