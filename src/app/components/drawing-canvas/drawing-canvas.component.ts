import { Component, ViewChild, ElementRef, AfterViewInit } from '@angular/core';
import { CanvasDrawingService } from '../../services/canvas-drawing.service';

@Component({
  selector: 'app-drawing-canvas',
  templateUrl: './drawing-canvas.component.html',
  styleUrls: ['./drawing-canvas.component.css'],
})
export class DrawingCanvasComponent implements AfterViewInit {
  @ViewChild('canvas', { static: false })
  canvasRef!: ElementRef<HTMLCanvasElement>;

  constructor(private drawingService: CanvasDrawingService) {}

  ngAfterViewInit(): void {
    const canvas = this.canvasRef.nativeElement;
    canvas.width = 800;
    canvas.height = 600;
    this.drawingService.initCanvas(canvas);
  }

  togglePencil(): void {
    if (this.drawingService.isPencilActivated()) {
      this.drawingService.deactivatePencil();
    } else {
      this.drawingService.activatePencil();
    }
  }

  isPencilActive(): boolean {
    return this.drawingService.isPencilActivated();
  }

  onMouseDown(event: MouseEvent): void {
    this.drawingService.startDrawing(event);
  }

  onMouseMove(event: MouseEvent): void {
    this.drawingService.draw(event);
  }

  onMouseUp(): void {
    this.drawingService.stopDrawing();
  }

  saveAsSVG(): void {
    this.drawingService.downloadSVG();
  }

  clearCanvas(): void {
    this.drawingService.clearCanvas();
  }
}
