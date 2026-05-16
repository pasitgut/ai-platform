"use client";

import { useState, useMemo, useCallback } from "react";
import { promptFrameworks } from "@/data/prompt-frameworks";
import { FrameworkSelector } from "./prompt-generator/FrameworkSelector";
import { MagicAutofill } from "./prompt-generator/MagicAutofill";
import { FrameworkInfo } from "./prompt-generator/FrameworkInfo";
import { InputFields } from "./prompt-generator/InputFields";
import { LivePreview } from "./prompt-generator/LivePreview";

export default function PromptGenerator() {
  const [selectedId, setSelectedId] = useState(promptFrameworks[0].id);
  const [inputs, setInputs] = useState<Record<string, string>>({});

  const activeFramework = useMemo(() => 
    promptFrameworks.find((f) => f.id === selectedId) || promptFrameworks[0]
  , [selectedId]);

  const handleFrameworkChange = useCallback((id: string) => {
    setSelectedId(id);
    setInputs({});
  }, []);

  const handleAutofill = useCallback((result: Record<string, string>) => {
    setInputs(result);
  }, []);

  const handleInputChange = useCallback((id: string, value: string) => {
    setInputs((prev) => ({ ...prev, [id]: value }));
  }, []);

  const generatedPrompt = useMemo(() => 
    activeFramework.template(inputs)
  , [activeFramework, inputs]);

  const hasInputs = useMemo(() => 
    Object.values(inputs).some(v => v.trim())
  , [inputs]);

  return (
    <div className="max-w-[1200px] mx-auto px-6 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        
        {/* Left Column: Input Controls (Col 7) */}
        <div className="lg:col-span-7 space-y-8">
          
          <FrameworkSelector 
            frameworks={promptFrameworks} 
            selectedId={selectedId} 
            onSelect={handleFrameworkChange} 
          />

          <div className="grid grid-cols-1 gap-6">
            <MagicAutofill 
              selectedId={selectedId} 
              onAutofill={handleAutofill} 
            />
            
            <FrameworkInfo framework={activeFramework} />
          </div>

          <InputFields 
            framework={activeFramework} 
            inputs={inputs} 
            onInputChange={handleInputChange} 
          />

        </div>

        {/* Right Column: Large Live Preview (Col 5) */}
        <div className="lg:col-span-5">
          <LivePreview 
            prompt={generatedPrompt} 
            hasInputs={hasInputs} 
          />
        </div>

      </div>
    </div>
  );
}
