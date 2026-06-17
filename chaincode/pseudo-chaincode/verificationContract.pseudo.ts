// Pseudo-code only. Not deployed to a Fabric network.

export class VerificationAndDispensingContract {
  async verifyDrug(ctx: any, serialNumber: string): Promise<string> {
    const data = await ctx.stub.getState(serialNumber);
    if (!data || data.length === 0) {
      return JSON.stringify({ serialNumber, result: 'Unknown', riskScore: 90 });
    }

    const unit = JSON.parse(data.toString());
    if (unit.status === 'Recalled') {
      return JSON.stringify({ serialNumber, result: 'Recalled', riskScore: 95 });
    }

    if (unit.status === 'Expired') {
      return JSON.stringify({ serialNumber, result: 'Expired', riskScore: 85 });
    }

    return JSON.stringify({ serialNumber, result: 'Valid', riskScore: unit.riskScore ?? 10 });
  }

  async dispenseDrug(ctx: any, serialNumber: string, hospitalID: string): Promise<void> {
    const verification = JSON.parse(await this.verifyDrug(ctx, serialNumber));
    if (verification.result !== 'Valid') {
      throw new Error(`Dispensing blocked: ${verification.result}`);
    }
    await ctx.stub.putState(`DISPENSE-${serialNumber}`, Buffer.from(JSON.stringify({ serialNumber, hospitalID, timestamp: new Date().toISOString() })));
  }
}
