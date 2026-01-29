import { Injectable } from '@angular/core';

interface DrawingPoint {
  x: number;
  y: number;
}

interface DrawingPath {
  points: DrawingPoint[];
}

@Injectable({
  providedIn: 'root'
})
export class CanvasDrawingService {
  private canvas: HTMLCanvasElement | null = null;
  private ctx: CanvasRenderingContext2D | null = null;
  private isDrawing = false;
  private isPencilActive = false;
  private paths: DrawingPath[] = [];
  private currentPath: DrawingPath | null = null;

  initCanvas(canvas: HTMLCanvasElement): void {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    
    if (this.ctx) {
      this.ctx.strokeStyle = '#000000';
      this.ctx.lineWidth = 2;
      this.ctx.lineCap = 'round';
      this.ctx.lineJoin = 'round';
    }
  }

  activatePencil(): void {
    this.isPencilActive = true;
  }

  deactivatePencil(): void {
    this.isPencilActive = false;
    this.isDrawing = false;
  }

  isPencilActivated(): boolean {
    return this.isPencilActive;
  }

  startDrawing(event: MouseEvent): void {
    if (!this.isPencilActive || !this.ctx || !this.canvas) return;

    this.isDrawing = true;
    const rect = this.canvas.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    this.currentPath = { points: [{ x, y }] };
  }

  draw(event: MouseEvent): void {
    if (!this.isDrawing || !this.isPencilActive || !this.ctx || !this.canvas || !this.currentPath) return;

    const rect = this.canvas.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    this.currentPath.points.push({ x, y });

    // Draw the line segment
    this.ctx.beginPath();
    const prevPoint = this.currentPath.points[this.currentPath.points.length - 2];
    this.ctx.moveTo(prevPoint.x, prevPoint.y);
    this.ctx.lineTo(x, y);
    this.ctx.stroke();
  }

  stopDrawing(): void {
    if (!this.isDrawing || !this.currentPath) return;

    this.isDrawing = false;
    if (this.currentPath.points.length > 1) {
      this.paths.push(this.currentPath);
    }
    this.currentPath = null;
  }

  clearCanvas(): void {
    if (!this.ctx || !this.canvas) return;
    
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    this.paths = [];
  }

  saveAsSVG(): string {
    if (!this.canvas) return '';

    const width = this.canvas.width;
    const height = this.canvas.height;
    
    let pathData = '';
    
    this.paths.forEach(path => {
      if (path.points.length > 1) {
        const firstPoint = path.points[0];
        pathData += `<path d="M ${firstPoint.x},${firstPoint.y}`;
        
        for (let i = 1; i < path.points.length; i++) {
          const point = path.points[i];
          pathData += ` L ${point.x},${point.y}`;
        }
        
        pathData += `" stroke="#000000" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
      }
    });

    const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
  ${pathData}
</svg>`;
    
    return svg;
  }

  downloadSVG(): void {
    const svgContent = this.saveAsSVG();
    const blob = new Blob([svgContent], { type: 'image/svg+xml' });
    const url = URL.createObjectURL(blob);
    
    const link = document.createElement('a');
    link.href = url;
    link.download = `canvas-drawing-${new Date().toISOString().slice(0, 10)}.svg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    URL.revokeObjectURL(url);
  }
}