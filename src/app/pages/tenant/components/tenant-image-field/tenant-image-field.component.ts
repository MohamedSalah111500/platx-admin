import { Component, EventEmitter, Input, OnChanges, OnDestroy, Output, SimpleChanges } from "@angular/core";

export type TenantImageKind = "logo" | "cover";

const ACCEPTED_TYPES = ["image/png", "image/jpeg", "image/webp"];
const MAX_SIZE_MB = 5;

@Component({
  selector: "platx-tenant-image-field",
  templateUrl: "./tenant-image-field.component.html",
  styleUrl: "./tenant-image-field.component.css",
})
export class TenantImageFieldComponent implements OnChanges, OnDestroy {
  @Input({ required: true }) kind!: TenantImageKind;
  @Input() existingUrl: string | null = null;
  @Output() fileChange = new EventEmitter<File | null>();

  readonly accept = ACCEPTED_TYPES.join(",");
  readonly maxSizeMb = MAX_SIZE_MB;
  previewUrl: string | null = null;
  fileName: string | null = null;
  error: "type" | "size" | null = null;
  dragging = false;
  private objectUrl: string | null = null;

  get isLogo(): boolean {
    return this.kind === "logo";
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes["existingUrl"] && !this.objectUrl) this.previewUrl = this.existingUrl;
  }

  ngOnDestroy(): void {
    this.releasePreview();
  }

  onSelect(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.pick(input.files?.[0]);
    input.value = "";
  }

  onDragOver(event: DragEvent): void {
    event.preventDefault();
    this.dragging = true;
  }

  onDrop(event: DragEvent): void {
    event.preventDefault();
    this.dragging = false;
    this.pick(event.dataTransfer?.files?.[0]);
  }

  remove(): void {
    this.releasePreview();
    this.previewUrl = this.existingUrl;
    this.fileName = null;
    this.error = null;
    this.fileChange.emit(null);
  }

  private pick(file: File | undefined): void {
    if (!file) return;
    if (!ACCEPTED_TYPES.includes(file.type)) {
      this.error = "type";
      return;
    }
    if (file.size > MAX_SIZE_MB * 1024 * 1024) {
      this.error = "size";
      return;
    }
    this.error = null;
    this.releasePreview();
    this.objectUrl = URL.createObjectURL(file);
    this.previewUrl = this.objectUrl;
    this.fileName = file.name;
    this.fileChange.emit(file);
  }

  private releasePreview(): void {
    if (this.objectUrl) URL.revokeObjectURL(this.objectUrl);
    this.objectUrl = null;
  }
}
