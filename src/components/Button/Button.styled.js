import styled from 'styled-components'
import { colors } from '../../styles/colors'

export const SButton = styled.button`
  border-radius: 4px;
  font-size: 14px;
  font-weight: 500;
  line-height: 1;
  cursor: pointer;
  border: none;
  outline: none;
`

export const SMainNewBtn = styled(SButton)`
  width: 178px;
  height: 30px;
  background-color: ${colors.primary};
  color: ${colors.white};
  margin-right: 20px;
  display: flex;
  align-items: center;
  justify-content: center;

  &:hover { background-color: ${colors.primaryHover}; }
`

export const SExitBtn = styled(SButton)`
  width: 72px;
  height: 30px;
  background: transparent;
  color: ${colors.primary};
  border: 1px solid ${colors.primary};
`