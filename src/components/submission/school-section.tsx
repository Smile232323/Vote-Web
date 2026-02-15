"use client";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { SCHOOL_TIERS, ENGLISH_TYPES } from "@/lib/constants";

interface Props {
  schoolTier: string;
  schoolName: string;
  onSchoolTierChange: (value: string) => void;
  onSchoolNameChange: (value: string) => void;
  englishType: string;
  englishScore: string;
  onEnglishTypeChange: (value: string) => void;
  onEnglishScoreChange: (value: string) => void;
  otherInfo: string;
  onOtherInfoChange: (value: string) => void;
}

export function SchoolSection({
  schoolTier,
  schoolName,
  onSchoolTierChange,
  onSchoolNameChange,
  englishType,
  englishScore,
  onEnglishTypeChange,
  onEnglishScoreChange,
  otherInfo,
  onOtherInfoChange,
}: Props) {
  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <Label>学校分区 *</Label>
        <Select value={schoolTier} onValueChange={onSchoolTierChange}>
          <SelectTrigger>
            <SelectValue placeholder="选择学校分区" />
          </SelectTrigger>
          <SelectContent>
            {SCHOOL_TIERS.map((tier) => (
              <SelectItem key={tier} value={tier}>
                {tier}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <div className="space-y-2">
        <Label>学校名称（选填）</Label>
        <Input
          placeholder="例如：北京大学"
          value={schoolName}
          onChange={(e) => onSchoolNameChange(e.target.value)}
        />
      </div>
      <div className="space-y-2">
        <Label>英语水平（选填）</Label>
        <div className="grid grid-cols-2 gap-3">
          <Select value={englishType} onValueChange={onEnglishTypeChange}>
            <SelectTrigger>
              <SelectValue placeholder="选择类型" />
            </SelectTrigger>
            <SelectContent>
              {ENGLISH_TYPES.map((t) => (
                <SelectItem key={t} value={t}>
                  {t}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {englishType && englishType !== "无" && (
            <Input
              type="number"
              placeholder="分数"
              value={englishScore}
              onChange={(e) => onEnglishScoreChange(e.target.value)}
            />
          )}
        </div>
      </div>
      <div className="space-y-2">
        <Label>其他信息（选填）</Label>
        <Textarea
          placeholder="关于学校的补充说明"
          value={otherInfo}
          onChange={(e) => onOtherInfoChange(e.target.value)}
          rows={2}
        />
      </div>
    </div>
  );
}
