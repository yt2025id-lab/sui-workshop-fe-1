"use client";
import Balance from "@/components/Balance";
import Faucet from "@/components/faucet";
import Escrow from "@/components/Escrow";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { WalletConnection } from "@/components/WalletConnection";
import ListMyEscrow from "@/components/MyListEscrow";

export default function page() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-4xl font-bold">Workshop SUI - Frontend</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-2">
        <span>Start Here!</span>
        <WalletConnection />
        <Balance />
        <Faucet />
        <Escrow />
        <ListMyEscrow />
      </CardContent>
    </Card>
  )
};
