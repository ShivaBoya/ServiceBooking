import React from "react";
import MainLayout from "../layouts/MainLayout";
import Hero from "../components/Hero";
import ProductSection from "../components/ProductSection";

export default function Home() {
  return (
    <MainLayout>
      <Hero />
      <ProductSection />
      {/* Add more sections to match Apple’s page if needed */}
    </MainLayout>
  );
}
