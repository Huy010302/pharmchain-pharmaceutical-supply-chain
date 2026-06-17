// Pseudo-code only. Not deployed to a Fabric network.

export interface DrugBatchRecord {
  batchID: string;
  drugID: string;
  drugName: string;
  manufacturerID: string;
  manufacturingDate: string;
  expirationDate: string;
  quantity: number;
  status: 'Manufactured' | 'InTransit' | 'Recalled' | 'Expired';
}

export class DrugRegistryContract {
  async registerDrugBatch(ctx: any, batch: DrugBatchRecord): Promise<void> {
    const exists = await ctx.stub.getState(batch.batchID);
    if (exists && exists.length > 0) {
      throw new Error(`Batch ${batch.batchID} already exists`);
    }
    await ctx.stub.putState(batch.batchID, Buffer.from(JSON.stringify(batch)));
  }

  async readDrugBatch(ctx: any, batchID: string): Promise<DrugBatchRecord> {
    const data = await ctx.stub.getState(batchID);
    if (!data || data.length === 0) {
      throw new Error(`Batch ${batchID} does not exist`);
    }
    return JSON.parse(data.toString()) as DrugBatchRecord;
  }
}
