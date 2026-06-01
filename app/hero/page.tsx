"use client";

import DashboardLayout from "@/components/DashboardLayout";
import PageHeader from "@/components/PageHeader";
import Card from "@/components/Card";
import Input from "@/components/Input";
import Button from "@/components/Button";
import { ImageIcon } from "lucide-react";

const heroData = {
  title: "Welcome to Our School",
  subtitle: "Empowering Future Leaders Through Quality Education",
  buttonText: "Learn More",
  buttonUrl: "/about",
};

export default function HeroPage() {
  return (
    <DashboardLayout>
      <PageHeader title="Hero Section" description="Manage your hero banner content" />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <Card title="Hero Content" className="p-6">
            <div className="space-y-5">
              <Input label="Title" defaultValue={heroData.title} />
              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-medium text-text-primary">Subtitle</label>
                <textarea
                  className="px-3 py-2.5 text-sm border rounded-xl border-border bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary focus:shadow-md transition-all duration-200 min-h-[80px]"
                  defaultValue={heroData.subtitle}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <Input label="Button Text" defaultValue={heroData.buttonText} />
                <Input label="Button URL" defaultValue={heroData.buttonUrl} />
              </div>
            </div>
          </Card>

          <Card title="Background Image" className="p-6">
            <div className="border-2 border-dashed border-border rounded-2xl p-10 text-center hover:border-primary/30 hover:bg-primary-50/20 transition-all duration-200 cursor-pointer group">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-surface to-surface-hover mx-auto mb-4 flex items-center justify-center group-hover:scale-110 transition-transform duration-200">
                <ImageIcon size={24} className="text-text-muted group-hover:text-primary transition-colors" />
              </div>
              <p className="text-sm font-medium text-text-primary mb-1">Upload Background Image</p>
              <p className="text-xs text-text-secondary mb-4">Recommended size: 1920x1080px</p>
              <Button variant="secondary">Choose File</Button>
            </div>
          </Card>
        </div>

        <div className="lg:col-span-1">
          <Card title="Preview" className="p-6">
            <div className="bg-gradient-to-br from-primary via-primary-dark to-primary-darker rounded-2xl p-6 text-center text-white shadow-lg">
              <h3 className="text-lg font-bold mb-2">{heroData.title}</h3>
              <p className="text-sm text-white/80 mb-4">{heroData.subtitle}</p>
              <span className="inline-block px-5 py-2.5 bg-white text-primary rounded-xl text-sm font-medium shadow-sm">
                {heroData.buttonText}
              </span>
            </div>
          </Card>

          <div className="mt-6 flex gap-3">
            <Button className="flex-1">Save Changes</Button>
            <Button variant="secondary">Reset</Button>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
