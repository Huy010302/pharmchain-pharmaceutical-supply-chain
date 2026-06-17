// Pseudo-code only. Not deployed to a Fabric network.

export class OwnershipTransferContract {
  async transferOwnership(ctx: any, serialNumber: string, senderOrg: string, receiverOrg: string, shipmentID: string): Promise<void> {
    const unitBytes = await ctx.stub.getState(serialNumber);
    if (!unitBytes || unitBytes.length === 0) {
      throw new Error(`Serialized unit ${serialNumber} does not exist`);
    }

    const unit = JSON.parse(unitBytes.toString());
    if (unit.currentOwner !== senderOrg) {
      throw new Error(`Invalid sender. Current owner is ${unit.currentOwner}`);
    }

    unit.currentOwner = receiverOrg;
    unit.status = 'InTransit';
    await ctx.stub.putState(serialNumber, Buffer.from(JSON.stringify(unit)));
    await ctx.stub.putState(`TRANSFER-${serialNumber}-${Date.now()}`, Buffer.from(JSON.stringify({ serialNumber, senderOrg, receiverOrg, shipmentID })));
  }
}
