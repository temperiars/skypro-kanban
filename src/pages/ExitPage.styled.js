import styled from 'styled-components'
import { Link } from 'react-router-dom'
import { colors } from '../styles/colors'

export const SOverlay = styled.div`
  width: 100%;
  min-height: 100vh;
  position: fixed;
  top: 0;
  left: 0;
  z-index: 5;
  background: rgba(0, 0, 0, 0.4);
  display: flex;
  align-items: center;
  justify-content: center;
`

export const SBlock = styled.div`
  background-color: ${colors.white};
  max-width: 370px;
  width: 100%;
  padding: 50px 28px;
  border-radius: 10px;
  border: 0.7px solid #d4dbe5;
  box-shadow: 0px 4px 67px -12px rgba(0, 0, 0, 0.13);
  text-align: center;
`

export const STitle = styled.h2`
  font-size: 20px;
  font-weight: 700;
  line-height: 30px;
  letter-spacing: -0.4px;
  margin-bottom: 20px;
  color: ${colors.black};
`

export const SGroup = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
`

export const SYes = styled.button`
  width: 153px;
  height: 30px;
  background-color: ${colors.primary};
  border-radius: 4px;
  border: none;
  color: ${colors.white};
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;

  &:hover {
    background-color: ${colors.primaryHover};
  }
`

export const SNo = styled(Link)`
  width: 153px;
  height: 30px;
  border-radius: 4px;
  border: 0.7px solid ${colors.primary};
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${colors.primary};
  font-size: 14px;
  font-weight: 500;
  background: transparent;
`