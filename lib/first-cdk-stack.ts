import * as cdk from 'aws-cdk-lib/core'
import { Construct } from 'constructs'
import * as s3 from 'aws-cdk-lib/aws-s3'

export class FirstCdkStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props)
    const bucket = new s3.Bucket(this, 'FirstCDKProjectBucket', {
      removalPolicy: cdk.RemovalPolicy.DESTROY,
      autoDeleteObjects: true,
    })
    const bucket2 = new s3.Bucket(this, 'SecondCDKProjectBucket', {
      removalPolicy: cdk.RemovalPolicy.DESTROY,
      autoDeleteObjects: true,
      publicReadAccess: true,
      websiteIndexDocument: 'index.html',
      blockPublicAccess: new s3.BlockPublicAccess({
        blockPublicAcls: false,
        blockPublicPolicy: false,
        ignorePublicAcls: false,
        restrictPublicBuckets: false,
      }),
    })
    new cdk.CfnOutput(this, 'BucketName', {
      value: bucket.bucketName,
      description: 'Random text',
    })
  }
}
