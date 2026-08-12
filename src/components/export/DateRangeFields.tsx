import { TextInput } from "@/components/ui/Field";
import { todayIso } from "@/lib/utils";

interface DateRangeFieldsProps {
  startDate: string;
  endDate: string;
  onStartDateChange: (value: string) => void;
  onEndDateChange: (value: string) => void;
}

export function DateRangeFields({
  startDate,
  endDate,
  onStartDateChange,
  onEndDateChange,
}: DateRangeFieldsProps) {
  return (
    <div>
      <span className="mb-2 block text-sm font-medium text-slate-700">Date range</span>
      <div className="flex items-center gap-2">
        <TextInput
          type="date"
          aria-label="Start date"
          value={startDate}
          max={endDate || todayIso()}
          onChange={(e) => onStartDateChange(e.target.value)}
        />
        <span className="text-sm text-slate-400">to</span>
        <TextInput
          type="date"
          aria-label="End date"
          value={endDate}
          min={startDate || undefined}
          max={todayIso()}
          onChange={(e) => onEndDateChange(e.target.value)}
        />
      </div>
      <p className="mt-1.5 text-xs text-slate-400">Leave blank to include all-time records.</p>
    </div>
  );
}
