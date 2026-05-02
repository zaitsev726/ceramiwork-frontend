#!/bin/bash
# certificate-manager.sh certificate <certificate-id>

TOKEN=$(curl -s -H Metadata-Flavor:Google http://169.254.169.254/computeMetadata/v1/instance/service-accounts/default/token | jq -r '.access_token')

case $1 in
  certificate)
    curl -s "https://data.certificate-manager.api.cloud.yandex.net/certificate-manager/v1/certificates/$2:getContent" -H "Authorization: Bearer $TOKEN" | jq -r '.certificateChain[0]' | base64 -w 0
    ;;
  private-key)
    curl -s "https://data.certificate-manager.api.cloud.yandex.net/certificate-manager/v1/certificates/$2:getContent" -H "Authorization: Bearer $TOKEN" | jq -r '.privateKey' | base64 -w 0
    ;;
esac