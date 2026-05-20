import json
import os


def load_secrets_into_env() -> None:
    arn = os.environ.get("SECRETS_MANAGER_ARN")
    if not arn:
        return

    import boto3

    client = boto3.client("secretsmanager", region_name=os.environ["AWS_REGION"])
    response = client.get_secret_value(SecretId=arn)
    secrets: dict = json.loads(response["SecretString"])

    for key, value in secrets.items():
        os.environ.setdefault(key, str(value))
