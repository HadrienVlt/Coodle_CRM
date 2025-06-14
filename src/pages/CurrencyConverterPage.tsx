
import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { currencies } from "@/lib/currencies";
import { ArrowRightLeft } from "lucide-react";

export default function CurrencyConverterPage() {
  const [amount, setAmount] = useState("1");
  const [fromCurrency, setFromCurrency] = useState("eur");
  const [toCurrency, setToCurrency] = useState("usd");
  const [result, setResult] = useState<number | null>(null);

  const handleConvert = () => {
    // Placeholder logic - this doesn't use real-time rates
    const randomRate = 1.08;
    const convertedAmount = parseFloat(amount) * randomRate;
    setResult(convertedAmount);
  };

  const handleSwapCurrencies = () => {
    const oldFrom = fromCurrency;
    setFromCurrency(toCurrency);
    setToCurrency(oldFrom);
  };

  return (
    <div>
      <h1 className="text-2xl font-bold tracking-tight">Convertisseur de monnaie</h1>
      <Card className="mt-6">
        <CardHeader>
          <CardTitle>Convertir</CardTitle>
          <CardDescription>
            Convertissez rapidement des montants d'une devise à une autre.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 items-end gap-4 md:grid-cols-[1fr_1fr_auto_1fr]">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="amount" className="text-sm font-medium">Montant</label>
              <Input
                id="amount"
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="1.00"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium">De</label>
              <Select value={fromCurrency} onValueChange={setFromCurrency}>
                <SelectTrigger>
                  <SelectValue placeholder="Sélectionnez une devise" />
                </SelectTrigger>
                <SelectContent>
                  {currencies.map((currency) => (
                    <SelectItem key={currency.code} value={currency.code}>
                      {currency.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <Button variant="ghost" size="icon" onClick={handleSwapCurrencies} aria-label="Inverser les devises">
              <ArrowRightLeft className="h-4 w-4" />
            </Button>

            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium">À</label>
              <Select value={toCurrency} onValueChange={setToCurrency}>
                <SelectTrigger>
                  <SelectValue placeholder="Sélectionnez une devise" />
                </SelectTrigger>
                <SelectContent>
                  {currencies.map((currency) => (
                    <SelectItem key={currency.code} value={currency.code}>
                      {currency.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          <Button onClick={handleConvert} className="mt-4">
            Convertir
          </Button>

          {result !== null && (
            <div className="mt-6 rounded-lg bg-muted p-4">
              <p className="text-lg font-semibold">
                {amount || 0} {currencies.find(c => c.code === fromCurrency)?.name} =
              </p>
              <p className="text-2xl font-bold text-primary">
                {result.toFixed(2)} {currencies.find(c => c.code === toCurrency)?.name}
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
