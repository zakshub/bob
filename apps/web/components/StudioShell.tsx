"use client";

import { buildExperiencePlan } from "@bob/generator";
import type { ExperienceInput, ExperiencePlan } from "@bob/shared";
import {
  Boxes,
  Braces,
  Download,
  Eye,
  Gauge,
  GitBranch,
  LayoutDashboard,
  Play,
  RefreshCcw,
  SlidersHorizontal,
  Sparkles,
  WandSparkles
} from "lucide-react";
import { useDeferredValue, useState, useTransition } from "react";
import { ExperiencePreview } from "./ExperiencePreview";

const initialInput: ExperienceInput = {
  brandName: "Diyazee",
  industry: "luxury_fashion",
  mood: "soft, premium, warm, fabric-led",
  description: "One-page collection launch with a flowing textile world, slow editorial reveals, and a product story that feels crafted.",
  colorPreference: "teal, cress, warm gold",
  sceneStyle: "fabric_wave",
  motionStyle: "slow_cinematic_reveal"
};

const tabs = [
  { id: "brief", label: "Brief", icon: Sparkles },
  { id: "blueprint", label: "Flow", icon: LayoutDashboard },
  { id: "design", label: "Design", icon: SlidersHorizontal },
  { id: "json", label: "JSON", icon: Braces }
] as const;

type TabId = (typeof tabs)[number]["id"];

function updateInput<K extends keyof ExperienceInput>(
  input: ExperienceInput,
  key: K,
  value: ExperienceInput[K]
) {
  return {
    ...input,
    [key]: value
  };
}

function InspectorPanel({
  plan,
  activeTab,
  setActiveTab
}: {
  plan: ExperiencePlan;
  activeTab: TabId;
  setActiveTab: (tab: TabId) => void;
}) {
  const activeSections = {
    brief: (
      <ul className="section-list">
        <li>
          <strong>{plan.brief.positioning}</strong>
          <small>{plan.brief.storyAngle}</small>
        </li>
        <li>
          <strong>Audience</strong>
          <small>{plan.brief.audience}</small>
        </li>
        <li>
          <strong>Emotion</strong>
          <small>{plan.brief.emotion}</small>
        </li>
      </ul>
    ),
    blueprint: (
      <ul className="section-list">
        {plan.blueprint.sections.map((section) => (
          <li key={section.id}>
            <strong>{section.title}</strong>
            <small>{section.purpose}</small>
          </li>
        ))}
      </ul>
    ),
    design: (
      <>
        <div className="metric-grid">
          <div className="metric">
            <span>Scene</span>
            <strong>{plan.scenePlan.preset}</strong>
          </div>
          <div className="metric">
            <span>Motion</span>
            <strong>{plan.motionTimeline.preset}</strong>
          </div>
        </div>
        <div className="swatches">
          {Object.entries(plan.designSystem.palette).map(([name, value]) => (
            <div className="swatch" key={name} style={{ background: value }} title={name} />
          ))}
        </div>
      </>
    ),
    json: <pre className="json-block">{JSON.stringify(plan, null, 2)}</pre>
  } satisfies Record<TabId, React.ReactNode>;

  return (
    <aside className="inspector">
      <div className="pane-scroll">
        <div className="status-row">
          <h2 className="inspector-title">Plan</h2>
          <span className="status-pill">
            <span className="status-dot" />
            Ready
          </span>
        </div>
        <div className="metric-grid">
          <div className="metric">
            <span>Sections</span>
            <strong>{plan.blueprint.sections.length}</strong>
          </div>
          <div className="metric">
            <span>Budget</span>
            <strong>{plan.qa.performanceBudget}</strong>
          </div>
        </div>
        <div className="tab-list" role="tablist" aria-label="Plan panels">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                className="tab-button"
                data-active={activeTab === tab.id}
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                type="button"
              >
                <Icon size={15} />
                {tab.label}
              </button>
            );
          })}
        </div>
        {activeSections[activeTab]}
      </div>
    </aside>
  );
}

export function StudioShell() {
  const [input, setInput] = useState<ExperienceInput>(initialInput);
  const [plan, setPlan] = useState(() => buildExperiencePlan(initialInput));
  const [activeTab, setActiveTab] = useState<TabId>("brief");
  const [isPending, startTransition] = useTransition();
  const deferredPlan = useDeferredValue(plan);

  function regeneratePlan() {
    startTransition(() => {
      setPlan(buildExperiencePlan(input));
    });
  }

  return (
    <div className="studio">
      <aside className="sidebar">
        <div className="pane-scroll">
          <div className="brand-row">
            <div className="brand-row">
              <div className="brand-mark">B</div>
              <div className="brand-copy">
                <strong>Bob Studio</strong>
                <span>staging.bob.zuhaib.pro</span>
              </div>
            </div>
            <div className="toolbar">
              <button className="icon-button" type="button" title="Preview">
                <Eye size={18} />
              </button>
              <button className="icon-button" type="button" title="Git branch">
                <GitBranch size={18} />
              </button>
            </div>
          </div>

          <section className="section-block">
            <h2 className="section-heading">Generate</h2>
            <div className="field">
              <label htmlFor="brandName">Brand</label>
              <input
                id="brandName"
                value={input.brandName}
                onChange={(event) => setInput(updateInput(input, "brandName", event.target.value))}
              />
            </div>
            <div className="field-row">
              <div className="field">
                <label htmlFor="industry">Category</label>
                <select
                  id="industry"
                  value={input.industry}
                  onChange={(event) => setInput(updateInput(input, "industry", event.target.value))}
                >
                  <option value="luxury_fashion">Luxury fashion</option>
                  <option value="ai_startup">AI startup</option>
                  <option value="product_launch">Product launch</option>
                  <option value="agency_portfolio">Agency portfolio</option>
                  <option value="experimental_story">Experimental story</option>
                </select>
              </div>
              <div className="field">
                <label htmlFor="sceneStyle">Scene</label>
                <select
                  id="sceneStyle"
                  value={input.sceneStyle}
                  onChange={(event) => setInput(updateInput(input, "sceneStyle", event.target.value))}
                >
                  <option value="fabric_wave">Fabric wave</option>
                  <option value="floating_object">Floating object</option>
                  <option value="product_orbit">Product orbit</option>
                  <option value="particle_field">Particle field</option>
                  <option value="abstract_tunnel">Abstract tunnel</option>
                </select>
              </div>
            </div>
            <div className="field">
              <label htmlFor="mood">Mood</label>
              <input
                id="mood"
                value={input.mood}
                onChange={(event) => setInput(updateInput(input, "mood", event.target.value))}
              />
            </div>
            <div className="field">
              <label htmlFor="description">Prompt</label>
              <textarea
                id="description"
                value={input.description}
                onChange={(event) => setInput(updateInput(input, "description", event.target.value))}
              />
            </div>
            <div className="field-row">
              <div className="field">
                <label htmlFor="motionStyle">Motion</label>
                <select
                  id="motionStyle"
                  value={input.motionStyle}
                  onChange={(event) => setInput(updateInput(input, "motionStyle", event.target.value))}
                >
                  <option value="slow_cinematic_reveal">Slow reveal</option>
                  <option value="scroll_camera_dolly">Camera dolly</option>
                  <option value="object_transform">Object transform</option>
                  <option value="text_mask_reveal">Text mask</option>
                  <option value="drag_to_explore">Drag explore</option>
                </select>
              </div>
              <div className="field">
                <label htmlFor="colorPreference">Palette</label>
                <input
                  id="colorPreference"
                  value={input.colorPreference}
                  onChange={(event) => setInput(updateInput(input, "colorPreference", event.target.value))}
                />
              </div>
            </div>
            <button className="primary-button" disabled={isPending} onClick={regeneratePlan} type="button">
              {isPending ? <RefreshCcw size={18} /> : <WandSparkles size={18} />}
              Generate plan
            </button>
          </section>

          <section className="section-block">
            <h2 className="section-heading">Export</h2>
            <div className="toolbar">
              <button className="ghost-button" type="button">
                <Play size={16} />
                Staging
              </button>
              <button className="ghost-button" type="button">
                <Download size={16} />
                Code
              </button>
              <button className="ghost-button" type="button">
                <Gauge size={16} />
                QA
              </button>
              <button className="ghost-button" type="button">
                <Boxes size={16} />
                Assets
              </button>
            </div>
          </section>
        </div>
      </aside>

      <ExperiencePreview plan={deferredPlan} />
      <InspectorPanel plan={deferredPlan} activeTab={activeTab} setActiveTab={setActiveTab} />
    </div>
  );
}

