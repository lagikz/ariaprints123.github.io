import { X, CheckCircle2 } from "lucide-react";

export const ProblemSection = () => {
  return (
    <section className="py-20 bg-muted">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
            Stop Wasting Time With Slow, Low-Quality Printing
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
            Ever sent a file to a print shop only to receive blurry colors or wrong sizes? Frustrated with slow turnaround and hidden costs? At PrintWorks, we get it. That's why we focus on speed, quality, and clarity — every time.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          <div className="bg-destructive/10 border-2 border-destructive rounded-xl p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-destructive rounded-full p-2">
                <X className="w-6 h-6 text-destructive-foreground" />
              </div>
              <h3 className="text-2xl font-bold text-destructive">Bad Printing</h3>
            </div>
            <ul className="space-y-3 text-foreground">
              <li className="flex gap-2">
                <X className="w-5 h-5 text-destructive flex-shrink-0 mt-0.5" />
                <span>Blurry, washed-out colors</span>
              </li>
              <li className="flex gap-2">
                <X className="w-5 h-5 text-destructive flex-shrink-0 mt-0.5" />
                <span>Wrong sizes and cuts</span>
              </li>
              <li className="flex gap-2">
                <X className="w-5 h-5 text-destructive flex-shrink-0 mt-0.5" />
                <span>Week-long wait times</span>
              </li>
              <li className="flex gap-2">
                <X className="w-5 h-5 text-destructive flex-shrink-0 mt-0.5" />
                <span>Hidden fees at checkout</span>
              </li>
            </ul>
          </div>

          <div className="bg-primary/10 border-2 border-primary rounded-xl p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-primary rounded-full p-2">
                <CheckCircle2 className="w-6 h-6 text-primary-foreground" />
              </div>
              <h3 className="text-2xl font-bold text-primary">PrintWorks Quality</h3>
            </div>
            <ul className="space-y-3 text-foreground">
              <li className="flex gap-2">
                <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                <span>Vibrant, accurate colors</span>
              </li>
              <li className="flex gap-2">
                <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                <span>Precise cuts every time</span>
              </li>
              <li className="flex gap-2">
                <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                <span>Same-day turnaround</span>
              </li>
              <li className="flex gap-2">
                <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                <span>Clear, upfront pricing</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};
