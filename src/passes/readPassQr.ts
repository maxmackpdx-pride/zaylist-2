type NativeDetector = {
  new (options: { formats: string[] }): {
    detect(video: HTMLVideoElement): Promise<{ rawValue: string }[]>;
  };
  getSupportedFormats?(): Promise<string[]>;
};

export async function createPassQrReader() {
  const Detector = (window as Window & { BarcodeDetector?: NativeDetector }).BarcodeDetector;
  let native: InstanceType<NativeDetector> | undefined;
  if (Detector) {
    try {
      if (!Detector.getSupportedFormats || (await Detector.getSupportedFormats()).includes("qr_code")) {
        native = new Detector({ formats: ["qr_code"] });
      }
    } catch {
      // A browser may expose the interface without a usable QR detector.
    }
  }

  let canvas: HTMLCanvasElement | undefined;
  let context: CanvasRenderingContext2D | null = null;
  let fallback: typeof import("jsqr").default | undefined;
  return async (video: HTMLVideoElement): Promise<string | undefined> => {
    if (video.readyState < HTMLMediaElement.HAVE_CURRENT_DATA || !video.videoWidth || !video.videoHeight) return;
    if (native) {
      try {
        return (await native.detect(video))[0]?.rawValue;
      } catch {
        native = undefined;
      }
    }
    // Decode locally. Camera images never leave this device.
    fallback ??= (await import("jsqr")).default;
    if (!canvas) {
      canvas = document.createElement("canvas");
      context = canvas.getContext("2d", { willReadFrequently: true });
    }
    if (!context) throw new Error("Cannot read camera frames");
    const scale = Math.min(1, 960 / Math.max(video.videoWidth, video.videoHeight));
    const width = Math.max(1, Math.round(video.videoWidth * scale));
    const height = Math.max(1, Math.round(video.videoHeight * scale));
    if (canvas.width !== width) canvas.width = width;
    if (canvas.height !== height) canvas.height = height;
    context.drawImage(video, 0, 0, width, height);
    return fallback(context.getImageData(0, 0, width, height).data, width, height)?.data;
  };
}
