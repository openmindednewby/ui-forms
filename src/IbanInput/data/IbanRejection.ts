/** Why an IBAN was refused; member names match the server validator. */
export enum IbanRejection {
  None = 'None',
  Missing = 'Missing',
  IllegalCharacter = 'IllegalCharacter',
  MalformedCountryCode = 'MalformedCountryCode',
  MalformedCheckDigits = 'MalformedCheckDigits',
  UnknownCountry = 'UnknownCountry',
  WrongLengthForCountry = 'WrongLengthForCountry',
  ChecksumFailed = 'ChecksumFailed',
}
