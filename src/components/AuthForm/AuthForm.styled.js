import styled from 'styled-components'
import { Link } from 'react-router-dom'
import { colors } from '../../styles/colors'

export const SWrapper = styled.div`
  width: 100%;
  min-height: 100vh;
  background-color: ${colors.bgMain};
  display: flex;
  justify-content: center;
  align-items: center;
`

export const SBlock = styled.div`
  background-color: ${colors.white};
  max-width: 368px;
  width: 100%;
  padding: 50px 60px;
  border-radius: 10px;
  border: 0.7px solid #d4dbe5;
  box-shadow: 0px 4px 67px -12px rgba(0, 0, 0, 0.13);
`

export const STitle = styled.h2`
  text-align: center;
  font-size: 20px;
  font-weight: 700;
  line-height: 30px;
  letter-spacing: -0.6px;
  margin-bottom: 20px;
  color: ${colors.black};
`

export const SForm = styled.form`
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
`

export const SInput = styled.input`
  width: 100%;
  min-width: 100%;
  height: 30px;
  border-radius: 8px;
  outline: none;
  padding: 0 8px;
  font-size: 14px;
  font-family: inherit;
  margin-bottom: 0;
  border: ${({ $error }) =>
    $error ? `1px solid ${colors.error}` : '0.7px solid rgba(148, 166, 190, 0.4)'};

  &:not(:last-of-type) {
    margin-bottom: 7px;
  }

  &::placeholder {
    color: ${colors.textMuted};
    font-size: 14px;
    line-height: 21px;
    letter-spacing: -0.28px;
  }
`

export const SError = styled.p`
  color: ${colors.error};
  font-size: 12px;
  margin-bottom: 10px;
  text-align: center;
`

export const SButton = styled.button`
  width: 100%;
  height: 30px;
  background-color: ${colors.primary};
  border-radius: 4px;
  margin-top: 20px;
  margin-bottom: 20px;
  border: none;
  outline: none;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  font-weight: 500;
  color: ${colors.white};
  cursor: pointer;

  &:hover {
    background-color: ${colors.primaryHover};
  }
`

export const SText = styled.p`
  text-align: center;
  color: ${colors.textHint};
  font-size: 14px;
  font-weight: 400;
  line-height: 150%;
  letter-spacing: -0.14px;
`

export const SLink = styled(Link)`
  color: ${colors.textHint};
  font-size: 14px;
  line-height: 150%;
  letter-spacing: -0.14px;
  text-decoration: underline;
`