declare module "aos" {
  export type AosOptions = {
    duration?: number;
    easing?: string;
    offset?: number;
    once?: boolean;
  };

  const AOS: {
    init: (options?: AosOptions) => void;
    refresh: () => void;
    refreshHard: () => void;
  };

  export default AOS;
}
