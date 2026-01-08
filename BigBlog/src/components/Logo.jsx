import React from "react";

// Simple text logo; swap for an <img src={...} /> if you have an asset.
export default function Logo({ width = "100px" }) {
  return (
    <div style={{ width }} className="font-bold tracking-wider">
      DevUI
    </div>
  );
}
