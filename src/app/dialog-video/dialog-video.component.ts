import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

@Component({
  selector: 'app-dialog-video',
  templateUrl: './dialog-video.component.html',
  styleUrls: ['./dialog-video.component.css']
})
export class DialogVideoComponent {
  videoUrl: SafeResourceUrl;
  videoId: string = "";

  constructor(
    @Inject(MAT_DIALOG_DATA) public data: { videoUrl: string },
    private dialogRef: MatDialogRef<DialogVideoComponent>,
    public sanitizer: DomSanitizer
  ) {
    const videoId = this.extractVideoId(data.videoUrl);
    this.videoUrl = this.sanitizer.bypassSecurityTrustResourceUrl(
      `https://www.youtube.com/embed/${videoId}?autoplay=0`
    );
    this.videoId = this.extractVideoId(data.videoUrl);
  }

  private extractVideoId(url: string): string {
    const match = url.match(/(?:\?v=|\.be\/)([a-zA-Z0-9_-]{11})/);
    return match ? match[1] : url;
  }

}
