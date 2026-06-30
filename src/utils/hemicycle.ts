/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface SeatPoint {
  id: number;
  x: number;
  y: number;
  row: number;
  angle?: number;
}

export interface Party {
  id: string;
  name: string;
  seats: number;
  color: string;
}

export interface Coalition {
  id: string;
  name: string;
  partyIds: string[];
}

/**
 * Generates exact coordinate points for different hemicycle styles
 */
export function generateHemicycleSeats(
  totalSeats: number,
  style: string,
  spacingMultiplier: number = 1.0,
  pointSizeMultiplier: number = 1.0
): SeatPoint[] {
  if (totalSeats <= 0) return [];

  const points: SeatPoint[] = [];

  switch (style) {
    case "semiCircle":
      return generateArcSeats(totalSeats, 175, 5, 120, 340, spacingMultiplier);
    
    case "horseshoe":
      return generateArcSeats(totalSeats, 215, -35, 120, 340, spacingMultiplier);
    
    case "fullCircle":
      return generateArcSeats(totalSeats, 180, -180, 60, 320, spacingMultiplier);
    
    case "eu":
      return generateEuSeats(totalSeats, 175, 5, 120, 340, spacingMultiplier);
    
    case "westminster":
      return generateWestminsterSeats(totalSeats, spacingMultiplier);
    
    case "china":
      return generateChinaSeats(totalSeats, spacingMultiplier);

    case "shallowArc":
      return generateArcSeats(totalSeats, 150, 30, 140, 320, spacingMultiplier);

    case "oval":
      return generateOvalSeats(totalSeats, spacingMultiplier);

    case "houseOfLords":
      return generateHouseOfLordsSeats(totalSeats, spacingMultiplier);

    case "auditorium":
      return generateArcSeats(totalSeats, 140, 40, 130, 350, spacingMultiplier);

    case "galacticSenate":
      return generateGalacticSenateSeats(totalSeats, spacingMultiplier);

    case "councilOfElrond":
      return generateCouncilOfElrondSeats(totalSeats, spacingMultiplier);

    case "citadelCouncil":
      return generateCitadelCouncilSeats(totalSeats, spacingMultiplier);

    case "panemCapitol":
      return generatePanemCapitolSeats(totalSeats, spacingMultiplier);

    case "starfleetConcentric":
      return generateStarfleetSeats(totalSeats, spacingMultiplier);
    
    default:
      return generateArcSeats(totalSeats, 175, 5, 120, 340, spacingMultiplier);
  }
}

/**
 * Generates concentric arc-based seats (Semi-circle, Horseshoe, Full Circle)
 */
function generateArcSeats(
  totalSeats: number,
  startAngle: number,
  endAngle: number,
  rMin: number,
  rMax: number,
  spacing: number
): SeatPoint[] {
  const points: SeatPoint[] = [];
  
  // Calculate optimal number of rows
  // sqrt(N) * factor is a great visual proxy
  const numRows = Math.max(3, Math.min(25, Math.ceil(Math.sqrt(totalSeats) * 0.45 * spacing)));
  
  // Apply spacing multiplier to radius range
  const rMinScaled = rMin * (2 - spacing);
  const rMaxScaled = rMax;
  
  // Calculate radius for each row
  const rowRadii: number[] = [];
  for (let i = 0; i < numRows; i++) {
    const r = numRows > 1
      ? rMinScaled + i * (rMaxScaled - rMinScaled) / (numRows - 1)
      : rMinScaled;
    rowRadii.push(r);
  }
  
  // Distribute seats across rows proportionally to radius
  const sumRadii = rowRadii.reduce((sum, r) => sum + r, 0);
  let seatsPerRow = rowRadii.map(r => Math.round(totalSeats * r / sumRadii));
  
  // Adjust so that we have EXACTLY totalSeats
  let currentSum = seatsPerRow.reduce((sum, s) => sum + s, 0);
  let diff = totalSeats - currentSum;
  
  let attempts = 0;
  while (diff !== 0 && attempts < 100) {
    attempts++;
    if (diff > 0) {
      // Add a seat to rows with fewer seats (outer to inner)
      for (let i = numRows - 1; i >= 0 && diff > 0; i--) {
        seatsPerRow[i]++;
        diff--;
      }
    } else {
      // Remove a seat from rows (inner to outer)
      for (let i = 0; i < numRows && diff < 0; i++) {
        if (seatsPerRow[i] > 1) {
          seatsPerRow[i]--;
          diff++;
        }
      }
    }
  }

  // Generate actual coordinates
  let idCounter = 0;
  for (let rIdx = 0; rIdx < numRows; rIdx++) {
    const r = rowRadii[rIdx];
    const rowSeatsCount = seatsPerRow[rIdx];
    if (rowSeatsCount <= 0) continue;
    
    for (let sIdx = 0; sIdx < rowSeatsCount; sIdx++) {
      // Distribute angles evenly
      const t = rowSeatsCount > 1 ? sIdx / (rowSeatsCount - 1) : 0.5;
      const angleDeg = startAngle - t * (startAngle - endAngle);
      const angleRad = (angleDeg * Math.PI) / 180;
      
      const x = r * Math.cos(angleRad);
      // In SVG, y axis goes down, so negative y is up
      const y = -r * Math.sin(angleRad);
      
      points.push({
        id: idCounter++,
        x,
        y,
        row: rIdx,
        angle: angleDeg
      });
    }
  }

  // To group seats of each party as a solid wedge from left to right,
  // we sort the points primarily by their angle (descending)
  points.sort((a, b) => {
    const angleA = a.angle ?? 0;
    const angleB = b.angle ?? 0;
    if (Math.abs(angleA - angleB) < 1e-5) {
      return a.row - b.row; // Inner row first for same angle
    }
    return angleB - angleA; // Left to right
  });

  // Re-index after sorting so index aligns with visual left-to-right flow
  return points.map((p, idx) => ({ ...p, id: idx }));
}

/**
 * Generates EU-style seats with a Central wedge/gap for the speaker
 */
function generateEuSeats(
  totalSeats: number,
  startAngle: number,
  endAngle: number,
  rMin: number,
  rMax: number,
  spacing: number
): SeatPoint[] {
  const points: SeatPoint[] = [];
  const numRows = Math.max(3, Math.min(25, Math.ceil(Math.sqrt(totalSeats) * 0.45 * spacing)));
  
  const rMinScaled = rMin * (2 - spacing);
  const rMaxScaled = rMax;
  
  const rowRadii: number[] = [];
  for (let i = 0; i < numRows; i++) {
    const r = numRows > 1
      ? rMinScaled + i * (rMaxScaled - rMinScaled) / (numRows - 1)
      : rMinScaled;
    rowRadii.push(r);
  }
  
  const sumRadii = rowRadii.reduce((sum, r) => sum + r, 0);
  let seatsPerRow = rowRadii.map(r => Math.round(totalSeats * r / sumRadii));
  
  let currentSum = seatsPerRow.reduce((sum, s) => sum + s, 0);
  let diff = totalSeats - currentSum;
  
  let attempts = 0;
  while (diff !== 0 && attempts < 100) {
    attempts++;
    if (diff > 0) {
      for (let i = numRows - 1; i >= 0 && diff > 0; i--) {
        seatsPerRow[i]++;
        diff--;
      }
    } else {
      for (let i = 0; i < numRows && diff < 0; i++) {
        if (seatsPerRow[i] > 1) {
          seatsPerRow[i]--;
          diff++;
        }
      }
    }
  }

  // EU Style: 180° arc with empty wedge between 82° and 98°
  // To avoid empty space losing seats, we distribute half of the seats of each row
  // in the left wing [175, 100] and the other half in the right wing [80, 5].
  let idCounter = 0;
  for (let rIdx = 0; rIdx < numRows; rIdx++) {
    const r = rowRadii[rIdx];
    const rowSeatsCount = seatsPerRow[rIdx];
    if (rowSeatsCount <= 0) continue;
    
    const leftCount = Math.ceil(rowSeatsCount / 2);
    const rightCount = rowSeatsCount - leftCount;
    
    // Left Wing: [175, 100]
    for (let sIdx = 0; sIdx < leftCount; sIdx++) {
      const t = leftCount > 1 ? sIdx / (leftCount - 1) : 0.5;
      const angleDeg = 175 - t * (175 - 100);
      const angleRad = (angleDeg * Math.PI) / 180;
      
      points.push({
        id: idCounter++,
        x: r * Math.cos(angleRad),
        y: -r * Math.sin(angleRad),
        row: rIdx,
        angle: angleDeg
      });
    }
    
    // Right Wing: [80, 5]
    for (let sIdx = 0; sIdx < rightCount; sIdx++) {
      const t = rightCount > 1 ? sIdx / (rightCount - 1) : 0.5;
      const angleDeg = 80 - t * (80 - 5);
      const angleRad = (angleDeg * Math.PI) / 180;
      
      points.push({
        id: idCounter++,
        x: r * Math.cos(angleRad),
        y: -r * Math.sin(angleRad),
        row: rIdx,
        angle: angleDeg
      });
    }
  }

  // Sort by angle (left to right)
  points.sort((a, b) => {
    const angleA = a.angle ?? 0;
    const angleB = b.angle ?? 0;
    if (Math.abs(angleA - angleB) < 1e-5) {
      return a.row - b.row;
    }
    return angleB - angleA;
  });

  return points.map((p, idx) => ({ ...p, id: idx }));
}

/**
 * Generates Westminster facing-blocks layout (Left vs. Right)
 */
function generateWestminsterSeats(totalSeats: number, spacing: number): SeatPoint[] {
  const points: SeatPoint[] = [];
  
  // Government on Left (1st half of points), Opposition on Right (2nd half of points)
  const leftCount = Math.ceil(totalSeats / 2);
  const rightCount = totalSeats - leftCount;
  
  // Determine grid dimensions
  // Typically, we want ~5 or 6 columns on each side, running vertically
  const cols = Math.max(3, Math.min(8, Math.round(5 * spacing)));
  
  // Distribute seats across columns for Left side
  let leftSeatsPerCol = Array(cols).fill(0).map(() => Math.floor(leftCount / cols));
  let leftDiff = leftCount - leftSeatsPerCol.reduce((s, c) => s + c, 0);
  for (let i = 0; i < leftDiff; i++) {
    leftSeatsPerCol[i]++;
  }
  
  // Left side coordinates:
  // x goes from -280 to -60 (facing center). Left-most column is -280, right-most column of left block is -60.
  // We want the seats of a party to be contiguous blocks.
  // We'll generate points in columns and sort them beautifully.
  let leftCounter = 0;
  for (let colIdx = 0; colIdx < cols; colIdx++) {
    const x = -280 + colIdx * (220) / (cols - 1);
    const colSeats = leftSeatsPerCol[colIdx];
    
    for (let rowIdx = 0; rowIdx < colSeats; rowIdx++) {
      const t = colSeats > 1 ? rowIdx / (colSeats - 1) : 0.5;
      // y goes from -200 to 200
      const y = -220 + t * 440;
      points.push({
        id: leftCounter++,
        x,
        y,
        row: colIdx,
        // Fake angle for polar sorting compatibility or ordering
        angle: 180 - (colIdx * 45 / cols) // Keeps columns in order
      });
    }
  }
  
  // Distribute seats across columns for Right side
  let rightSeatsPerCol = Array(cols).fill(0).map(() => Math.floor(rightCount / cols));
  let rightDiff = rightCount - rightSeatsPerCol.reduce((s, c) => s + c, 0);
  for (let i = 0; i < rightDiff; i++) {
    rightSeatsPerCol[i]++;
  }
  
  // Right side coordinates:
  // x goes from 60 to 280.
  let rightCounter = leftCount;
  for (let colIdx = 0; colIdx < cols; colIdx++) {
    // Reverse order of columns so opposition first row is closer to center or flows nicely
    const x = 60 + colIdx * (220) / (cols - 1);
    const colSeats = rightSeatsPerCol[colIdx];
    
    for (let rowIdx = 0; rowIdx < colSeats; rowIdx++) {
      const t = colSeats > 1 ? rowIdx / (colSeats - 1) : 0.5;
      const y = -220 + t * 440;
      points.push({
        id: rightCounter++,
        x,
        y,
        row: colIdx,
        angle: 45 - (colIdx * 45 / cols)
      });
    }
  }

  // Sort points to make left-to-right flow perfect:
  // We want left-side points first (ordered from left/col 0 to right/col C-1),
  // then right-side points (ordered from left/col 0 to right/col C-1).
  // Within each column, we sort from bottom (negative y) to top (positive y) or similar.
  points.sort((a, b) => {
    const isALeft = a.x < 0;
    const isBLeft = b.x < 0;
    
    if (isALeft && !isBLeft) return -1;
    if (!isALeft && isBLeft) return 1;
    
    // If both on left
    if (isALeft) {
      if (Math.abs(a.x - b.x) < 1e-3) {
        return a.y - b.y; // bottom to top
      }
      return a.x - b.x; // left columns first
    } else {
      // Both on right
      if (Math.abs(a.x - b.x) < 1e-3) {
        return a.y - b.y; // bottom to top
      }
      return a.x - b.x; // left columns first (so inner columns first, outer columns later)
    }
  });

  return points.map((p, idx) => ({ ...p, id: idx }));
}

/**
 * Generates China National People's Congress style seats (Highly dense concentric square rows)
 */
function generateChinaSeats(totalSeats: number, spacing: number): SeatPoint[] {
  const points: SeatPoint[] = [];
  
  // Concentric rectangular U-shapes facing the bottom
  const numRows = Math.max(4, Math.min(25, Math.ceil(Math.sqrt(totalSeats) * 0.4 * spacing)));
  
  const rMin = 80 * (2 - spacing);
  const rMax = 350;
  
  const rowRadii: number[] = [];
  for (let i = 0; i < numRows; i++) {
    const r = numRows > 1
      ? rMin + i * (rMax - rMin) / (numRows - 1)
      : rMin;
    rowRadii.push(r);
  }
  
  // Allocate seats to rows based on perimeter weight
  const sumRadii = rowRadii.reduce((sum, r) => sum + r, 0);
  let seatsPerRow = rowRadii.map(r => Math.round(totalSeats * r / sumRadii));
  
  let currentSum = seatsPerRow.reduce((sum, s) => sum + s, 0);
  let diff = totalSeats - currentSum;
  
  let attempts = 0;
  while (diff !== 0 && attempts < 100) {
    attempts++;
    if (diff > 0) {
      for (let i = numRows - 1; i >= 0 && diff > 0; i--) {
        seatsPerRow[i]++;
        diff--;
      }
    } else {
      for (let i = 0; i < numRows && diff < 0; i++) {
        if (seatsPerRow[i] > 1) {
          seatsPerRow[i]--;
          diff++;
        }
      }
    }
  }

  // Generate U-shape paths for each row
  let idCounter = 0;
  for (let rIdx = 0; rIdx < numRows; rIdx++) {
    const r = rowRadii[rIdx];
    const rowSeatsCount = seatsPerRow[rIdx];
    if (rowSeatsCount <= 0) continue;
    
    // Path runs from (-r, 40) -> (-r, -r) -> (r, -r) -> (r, 40)
    // Left segment length: r + 40
    // Top segment length: 2 * r
    // Right segment length: r + 40
    const leftLen = r + 40;
    const topLen = 2 * r;
    const rightLen = r + 40;
    const totalLen = leftLen + topLen + rightLen;
    
    for (let sIdx = 0; sIdx < rowSeatsCount; sIdx++) {
      const t = rowSeatsCount > 1 ? sIdx / (rowSeatsCount - 1) : 0.5;
      const dist = t * totalLen;
      
      let x = 0;
      let y = 0;
      
      if (dist < leftLen) {
        // Left vertical segment going up
        x = -r;
        y = 40 - dist;
      } else if (dist < leftLen + topLen) {
        // Top horizontal segment going right
        const u = dist - leftLen;
        x = -r + u;
        y = -r;
      } else {
        // Right vertical segment going down
        const u = dist - leftLen - topLen;
        x = r;
        y = -r + u;
      }
      
      // Calculate angular value for left-to-right sorting
      // Center of sorting is (0, 40)
      const angleDeg = (Math.atan2(-(y - 40), x) * 180) / Math.PI;
      
      points.push({
        id: idCounter++,
        x,
        y,
        row: rIdx,
        angle: angleDeg
      });
    }
  }

  // Sort by angle descending (left to right)
  points.sort((a, b) => {
    const angleA = a.angle ?? 0;
    const angleB = b.angle ?? 0;
    if (Math.abs(angleA - angleB) < 1e-3) {
      return a.row - b.row;
    }
    return angleB - angleA;
  });

  return points.map((p, idx) => ({ ...p, id: idx }));
}

/**
 * Generates Star Wars Galactic Senate style: Full circle with nested clustered pods
 */
function generateGalacticSenateSeats(totalSeats: number, spacing: number): SeatPoint[] {
  const points: SeatPoint[] = [];
  const seatsPerPod = totalSeats > 24 ? 4 : (totalSeats > 10 ? 2 : 1);
  const numPods = Math.ceil(totalSeats / seatsPerPod);
  
  const numRows = Math.max(2, Math.min(6, Math.ceil(Math.sqrt(numPods) * 0.4 * spacing)));
  const rMin = 100 * (2 - spacing);
  const rMax = 320;
  const rowRadii: number[] = [];
  for (let i = 0; i < numRows; i++) {
    rowRadii.push(numRows > 1 ? rMin + i * (rMax - rMin) / (numRows - 1) : rMin);
  }
  
  const sumRadii = rowRadii.reduce((sum, r) => sum + r, 0);
  let podsPerRow = rowRadii.map(r => Math.round(numPods * r / sumRadii));
  
  let currentSum = podsPerRow.reduce((sum, s) => sum + s, 0);
  let diff = numPods - currentSum;
  let attempts = 0;
  while (diff !== 0 && attempts < 100) {
    attempts++;
    if (diff > 0) {
      for (let i = numRows - 1; i >= 0 && diff > 0; i--) {
        podsPerRow[i]++;
        diff--;
      }
    } else {
      for (let i = 0; i < numRows && diff < 0; i++) {
        if (podsPerRow[i] > 1) {
          podsPerRow[i]--;
          diff++;
        }
      }
    }
  }
  
  let seatsAssigned = 0;
  let idCounter = 0;
  
  interface PodDef {
    x: number;
    y: number;
    angle: number;
    row: number;
    capacity: number;
  }
  const pods: PodDef[] = [];
  
  for (let rIdx = 0; rIdx < numRows; rIdx++) {
    const r = rowRadii[rIdx];
    const podsInRow = podsPerRow[rIdx];
    for (let pIdx = 0; pIdx < podsInRow; pIdx++) {
      const t = podsInRow > 1 ? pIdx / podsInRow : 0.5;
      const angleDeg = t * 360;
      const angleRad = (angleDeg * Math.PI) / 180;
      const px = r * Math.cos(angleRad);
      const py = -r * Math.sin(angleRad);
      
      pods.push({
        x: px,
        y: py,
        angle: angleDeg,
        row: rIdx,
        capacity: 0
      });
    }
  }
  
  let pIdx = 0;
  while (seatsAssigned < totalSeats) {
    pods[pIdx % pods.length].capacity++;
    seatsAssigned++;
    pIdx++;
  }
  
  pods.forEach((pod) => {
    const cap = pod.capacity;
    if (cap <= 0) return;
    
    const podRadius = 14 * spacing;
    
    for (let s = 0; s < cap; s++) {
      let dx = 0;
      let dy = 0;
      
      if (cap === 2) {
        const offset = s === 0 ? -podRadius : podRadius;
        const angleRad = ((pod.angle + 90) * Math.PI) / 180;
        dx = offset * Math.cos(angleRad);
        dy = -offset * Math.sin(angleRad);
      } else if (cap > 2) {
        const t = s / cap;
        const subAngle = t * 360 * Math.PI / 180;
        dx = podRadius * Math.cos(subAngle);
        dy = podRadius * Math.sin(subAngle);
      }
      
      points.push({
        id: idCounter++,
        x: pod.x + dx,
        y: pod.y + dy,
        row: pod.row,
        angle: pod.angle
      });
    }
  });
  
  points.sort((a, b) => {
    const angleA = a.angle ?? 0;
    const angleB = b.angle ?? 0;
    if (Math.abs(angleA - angleB) < 1e-3) {
      return a.row - b.row;
    }
    return angleB - angleA;
  });
  
  return points.map((p, idx) => ({ ...p, id: idx }));
}

/**
 * Generates Lord of the Rings Council of Elrond style: Perfect widely-spaced stone ring
 */
function generateCouncilOfElrondSeats(totalSeats: number, spacing: number): SeatPoint[] {
  const points: SeatPoint[] = [];
  const maxRows = totalSeats > 40 ? 2 : 1;
  const rMin = 180 * spacing;
  const rMax = 240 * spacing;
  
  const rowRadii: number[] = [];
  for (let i = 0; i < maxRows; i++) {
    rowRadii.push(maxRows > 1 ? rMin + i * (rMax - rMin) / (maxRows - 1) : rMin);
  }
  
  const sumRadii = rowRadii.reduce((sum, r) => sum + r, 0);
  let seatsPerRow = rowRadii.map(r => Math.round(totalSeats * r / sumRadii));
  
  let currentSum = seatsPerRow.reduce((sum, s) => sum + s, 0);
  let diff = totalSeats - currentSum;
  let attempts = 0;
  while (diff !== 0 && attempts < 100) {
    attempts++;
    if (diff > 0) {
      for (let i = maxRows - 1; i >= 0 && diff > 0; i--) {
        seatsPerRow[i]++;
        diff--;
      }
    } else {
      for (let i = 0; i < maxRows && diff < 0; i++) {
        if (seatsPerRow[i] > 1) {
          seatsPerRow[i]--;
          diff++;
        }
      }
    }
  }
  
  let idCounter = 0;
  for (let rIdx = 0; rIdx < maxRows; rIdx++) {
    const r = rowRadii[rIdx];
    const rowSeatsCount = seatsPerRow[rIdx];
    for (let sIdx = 0; sIdx < rowSeatsCount; sIdx++) {
      const t = rowSeatsCount > 1 ? sIdx / rowSeatsCount : 0.5;
      const angleDeg = t * 360;
      const angleRad = (angleDeg * Math.PI) / 180;
      
      points.push({
        id: idCounter++,
        x: r * Math.cos(angleRad),
        y: -r * Math.sin(angleRad),
        row: rIdx,
        angle: angleDeg
      });
    }
  }
  
  points.sort((a, b) => {
    const angleA = a.angle ?? 0;
    const angleB = b.angle ?? 0;
    if (Math.abs(angleA - angleB) < 1e-3) {
      return a.row - b.row;
    }
    return angleB - angleA;
  });
  
  return points.map((p, idx) => ({ ...p, id: idx }));
}

/**
 * Generates Mass Effect Citadel Council style: Star/Y-shape branching walk of seats
 */
function generateCitadelCouncilSeats(totalSeats: number, spacing: number): SeatPoint[] {
  const points: SeatPoint[] = [];
  
  const leftCount = Math.floor(totalSeats / 3);
  const rightCount = Math.floor(totalSeats / 3);
  const bottomCount = totalSeats - leftCount - rightCount;
  
  // Left Branch: up-left diagonal
  for (let i = 0; i < leftCount; i++) {
    const t = leftCount > 1 ? i / (leftCount - 1) : 0.5;
    const dist = 60 + t * 240 * spacing;
    const angleRad = (135 * Math.PI) / 180;
    points.push({
      id: i,
      x: dist * Math.cos(angleRad),
      y: -dist * Math.sin(angleRad),
      row: 0,
      angle: 135
    });
  }
  
  // Right Branch: up-right diagonal
  for (let i = 0; i < rightCount; i++) {
    const t = rightCount > 1 ? i / (rightCount - 1) : 0.5;
    const dist = 60 + t * 240 * spacing;
    const angleRad = (45 * Math.PI) / 180;
    points.push({
      id: leftCount + i,
      x: dist * Math.cos(angleRad),
      y: -dist * Math.sin(angleRad),
      row: 1,
      angle: 45
    });
  }
  
  // Bottom Branch: straight down
  for (let i = 0; i < bottomCount; i++) {
    const t = bottomCount > 1 ? i / (bottomCount - 1) : 0.5;
    const dist = 60 + t * 240 * spacing;
    const angleRad = (270 * Math.PI) / 180;
    points.push({
      id: leftCount + rightCount + i,
      x: dist * Math.cos(angleRad),
      y: -dist * Math.sin(angleRad),
      row: 2,
      angle: 270
    });
  }
  
  return points.map((p, idx) => ({ ...p, id: idx }));
}

/**
 * Generates Hunger Games Panem Capitol style: Super steep narrow block
 */
function generatePanemCapitolSeats(totalSeats: number, spacing: number): SeatPoint[] {
  return generateArcSeats(totalSeats, 135, 45, 120, 360, spacing);
}

/**
 * Generates Star Trek Federation Council: High-tech concentric hexagonal nested arrays
 */
function generateStarfleetSeats(totalSeats: number, spacing: number): SeatPoint[] {
  const points: SeatPoint[] = [];
  const rowSpacing = 38 * spacing;
  
  let currentRing = 1;
  const rings: { x: number; y: number; row: number; angle: number }[] = [];
  
  while (rings.length < totalSeats) {
    const r = currentRing * rowSpacing;
    const vertices: { x: number; y: number }[] = [];
    for (let i = 0; i < 6; i++) {
      const angleRad = (i * 60 * Math.PI) / 180;
      vertices.push({
        x: r * Math.cos(angleRad),
        y: -r * Math.sin(angleRad)
      });
    }
    
    for (let side = 0; side < 6; side++) {
      const start = vertices[side];
      const end = vertices[(side + 1) % 6];
      
      for (let step = 0; step < currentRing; step++) {
        const t = step / currentRing;
        const x = start.x + t * (end.x - start.x);
        const y = start.y + t * (end.y - start.y);
        const angleDeg = (Math.atan2(-y, x) * 180) / Math.PI;
        
        rings.push({
          x,
          y,
          row: currentRing,
          angle: angleDeg < 0 ? angleDeg + 360 : angleDeg
        });
      }
    }
    currentRing++;
  }
  
  const selected = rings.slice(0, totalSeats);
  
  selected.sort((a, b) => {
    return b.angle - a.angle;
  });
  
  return selected.map((p, idx) => ({
    id: idx,
    x: p.x,
    y: p.y,
    row: p.row,
    angle: p.angle
  }));
}

/**
 * Generates Bicameral Oval / Concentric Ellipse style
 */
function generateOvalSeats(totalSeats: number, spacing: number): SeatPoint[] {
  const points: SeatPoint[] = [];
  const numRows = Math.max(2, Math.min(10, Math.ceil(Math.sqrt(totalSeats) * 0.35 * spacing)));
  const aMin = 130 * (2 - spacing);
  const aMax = 280;
  const bFactor = 0.7;
  
  const rowRadii: number[] = [];
  for (let i = 0; i < numRows; i++) {
    rowRadii.push(numRows > 1 ? aMin + i * (aMax - aMin) / (numRows - 1) : aMin);
  }
  
  const sumRadii = rowRadii.reduce((sum, r) => sum + r, 0);
  let seatsPerRow = rowRadii.map(r => Math.round(totalSeats * r / sumRadii));
  
  let currentSum = seatsPerRow.reduce((sum, s) => sum + s, 0);
  let diff = totalSeats - currentSum;
  let attempts = 0;
  while (diff !== 0 && attempts < 100) {
    attempts++;
    if (diff > 0) {
      for (let i = numRows - 1; i >= 0 && diff > 0; i--) {
        seatsPerRow[i]++;
        diff--;
      }
    } else {
      for (let i = 0; i < numRows && diff < 0; i++) {
        if (seatsPerRow[i] > 1) {
          seatsPerRow[i]--;
          diff++;
        }
      }
    }
  }
  
  let idCounter = 0;
  for (let rIdx = 0; rIdx < numRows; rIdx++) {
    const a = rowRadii[rIdx];
    const b = a * bFactor;
    const rowSeatsCount = seatsPerRow[rIdx];
    for (let sIdx = 0; sIdx < rowSeatsCount; sIdx++) {
      const t = rowSeatsCount > 1 ? sIdx / rowSeatsCount : 0.5;
      const angleDeg = t * 360;
      const angleRad = (angleDeg * Math.PI) / 180;
      
      points.push({
        id: idCounter++,
        x: a * Math.cos(angleRad),
        y: -b * Math.sin(angleRad),
        row: rIdx,
        angle: angleDeg
      });
    }
  }
  
  points.sort((a, b) => {
    const angleA = a.angle ?? 0;
    const angleB = b.angle ?? 0;
    if (Math.abs(angleA - angleB) < 1e-3) {
      return a.row - b.row;
    }
    return angleB - angleA;
  });
  
  return points.map((p, idx) => ({ ...p, id: idx }));
}

/**
 * Generates House of Lords opposing benches with crossbenches style
 */
function generateHouseOfLordsSeats(totalSeats: number, spacing: number): SeatPoint[] {
  const points: SeatPoint[] = [];
  
  const crossCount = Math.max(1, Math.floor(totalSeats * 0.22));
  const leftCount = Math.ceil((totalSeats - crossCount) / 2);
  const rightCount = totalSeats - crossCount - leftCount;
  
  const cols = Math.max(2, Math.min(6, Math.round(4 * spacing)));
  let leftSeatsPerCol = Array(cols).fill(0).map(() => Math.floor(leftCount / cols));
  let leftDiff = leftCount - leftSeatsPerCol.reduce((s, c) => s + c, 0);
  for (let i = 0; i < leftDiff; i++) leftSeatsPerCol[i]++;
  
  let leftCounter = 0;
  for (let colIdx = 0; colIdx < cols; colIdx++) {
    const x = -260 + colIdx * (160) / (cols - 1 || 1);
    const colSeats = leftSeatsPerCol[colIdx];
    for (let rowIdx = 0; rowIdx < colSeats; rowIdx++) {
      const t = colSeats > 1 ? rowIdx / (colSeats - 1) : 0.5;
      const y = -220 + t * 340;
      points.push({
        id: leftCounter++,
        x,
        y,
        row: colIdx,
        angle: 180 - (colIdx * 45 / cols)
      });
    }
  }
  
  let rightSeatsPerCol = Array(cols).fill(0).map(() => Math.floor(rightCount / cols));
  let rightDiff = rightCount - rightSeatsPerCol.reduce((s, c) => s + c, 0);
  for (let i = 0; i < rightDiff; i++) rightSeatsPerCol[i]++;
  
  let rightCounter = leftCount;
  for (let colIdx = 0; colIdx < cols; colIdx++) {
    const x = 100 + colIdx * (160) / (cols - 1 || 1);
    const colSeats = rightSeatsPerCol[colIdx];
    for (let rowIdx = 0; rowIdx < colSeats; rowIdx++) {
      const t = colSeats > 1 ? rowIdx / (colSeats - 1) : 0.5;
      const y = -220 + t * 340;
      points.push({
        id: rightCounter++,
        x,
        y,
        row: colIdx,
        angle: 45 - (colIdx * 45 / cols)
      });
    }
  }
  
  const crossRows = Math.max(1, Math.min(4, Math.round(3 * spacing)));
  let crossSeatsPerRow = Array(crossRows).fill(0).map(() => Math.floor(crossCount / crossRows));
  let crossDiff = crossCount - crossSeatsPerRow.reduce((s, c) => s + c, 0);
  for (let i = 0; i < crossDiff; i++) crossSeatsPerRow[i]++;
  
  let crossCounter = leftCount + rightCount;
  for (let rIdx = 0; rIdx < crossRows; rIdx++) {
    const y = 160 + rIdx * (80) / (crossRows - 1 || 1);
    const rowSeats = crossSeatsPerRow[rIdx];
    for (let sIdx = 0; sIdx < rowSeats; sIdx++) {
      const t = rowSeats > 1 ? sIdx / (rowSeats - 1) : 0.5;
      const x = -180 + t * 360;
      points.push({
        id: crossCounter++,
        x,
        y,
        row: rIdx + cols,
        angle: 270 + (t - 0.5) * 40
      });
    }
  }
  
  points.sort((a, b) => {
    const getSection = (p: SeatPoint) => {
      if (p.x < 0 && p.y < 150) return 0;
      if (p.y >= 150) return 1;
      return 2;
    };
    const secA = getSection(a);
    const secB = getSection(b);
    if (secA !== secB) return secA - secB;
    
    if (Math.abs(a.x - b.x) < 1e-3) return a.y - b.y;
    return a.x - b.x;
  });
  
  return points.map((p, idx) => ({ ...p, id: idx }));
}
